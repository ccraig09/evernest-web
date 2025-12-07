import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateEventDto } from "./dto/create-event.dto";
import { UpdateEventDto } from "./dto/update-event.dto";
import { EventQueryDto } from "./dto/event-query.dto";
import { ThreadsService } from "../threads/threads.service";

@Injectable()
export class EventsService {
  constructor(
    private prisma: PrismaService,
    private threadsService: ThreadsService
  ) {}

  async findAll(query: EventQueryDto) {
    const { page = 1, limit = 20, city, state, startDate, endDate, status, lat, lng, radius } = query;
    const skip = (Number(page) - 1) * Number(limit);

    const where: any = {};
    if (city) where.city = city;
    if (state) where.state = state;
    if (startDate) where.startDate = { gte: new Date(startDate) };
    if (endDate) where.endDate = { lte: new Date(endDate) };
    if (status) where.status = status;

    // TODO: Add geo-location filtering if lat/lng provided
    // This would require PostGIS extension or manual distance calculation

    const [events, total] = await Promise.all([
      this.prisma.event.findMany({
        where,
        skip,
        take: Number(limit),
        include: {
          host: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          _count: {
            select: {
              vendorApplications: true,
              registrations: true,
            },
          },
        },
        orderBy: {
          startDate: "asc",
        },
      }),
      this.prisma.event.count({ where }),
    ]);

    return {
      events,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit)),
      },
    };
  }

  async findOne(id: string) {
    const event = await this.prisma.event.findUnique({
      where: { id },
      include: {
        host: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        _count: {
          select: {
            vendorApplications: true,
            registrations: true,
          },
        },
      },
    });

    if (!event) {
      throw new NotFoundException("Event not found");
    }

    return event;
  }

  async create(hostId: string, createDto: CreateEventDto) {
    // Validate mandatory fields
    this.validateMandatoryFields(createDto);

    // Validate date range
    const startDate = new Date(createDto.startDate);
    const endDate = new Date(createDto.endDate);

    if (startDate >= endDate) {
      throw new BadRequestException("End date must be after start date");
    }

    if (startDate < new Date()) {
      throw new BadRequestException("Start date must be in the future");
    }

    return this.prisma.event.create({
      data: {
        name: createDto.name,
        description: createDto.description,
        startDate,
        endDate,
        location: createDto.location,
        address: createDto.address,
        city: createDto.city,
        state: createDto.state,
        zipCode: createDto.zipCode,
        country: createDto.country || "US",
        latitude: createDto.latitude,
        longitude: createDto.longitude,
        expectedAttendance: createDto.expectedAttendance,
        capacity: createDto.capacity,
        parkingDetails: createDto.parkingDetails,
        parkingLocations: createDto.parkingLocations as any,
        securityMeasures: createDto.securityMeasures,
        hasMetalDetectors: createDto.hasMetalDetectors || false,
        hasBagCheck: createDto.hasBagCheck || false,
        prohibitedItems: createDto.prohibitedItems,
        hasFood: createDto.hasFood || false,
        hasAlcohol: createDto.hasAlcohol || false,
        isFamilyFriendly: createDto.isFamilyFriendly || false,
        hasWiFi: createDto.hasWiFi || false,
        hasElectricity: createDto.hasElectricity || false,
        providesTables: createDto.providesTables || false,
        providesChairs: createDto.providesChairs || false,
        setupTime: createDto.setupTime,
        breakdownTime: createDto.breakdownTime,
        contactName: createDto.contactName,
        contactEmail: createDto.contactEmail,
        contactPhone: createDto.contactPhone,
        imageUrls: createDto.imageUrls || [],
        hostId,
        status: "DRAFT",
      },
      include: {
        host: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async update(id: string, hostId: string, updateDto: UpdateEventDto) {
    const event = await this.findOne(id);

    if (event.hostId !== hostId) {
      throw new ForbiddenException("You are not authorized to update this event");
    }

    // Validate date range if dates are being updated
    if (updateDto.startDate && updateDto.endDate) {
      const startDate = new Date(updateDto.startDate);
      const endDate = new Date(updateDto.endDate);

      if (startDate >= endDate) {
        throw new BadRequestException("End date must be after start date");
      }
    }

    return this.prisma.event.update({
      where: { id },
      data: {
        ...updateDto,
        startDate: updateDto.startDate ? new Date(updateDto.startDate) : undefined,
        endDate: updateDto.endDate ? new Date(updateDto.endDate) : undefined,
        parkingLocations: updateDto.parkingLocations as any,
      },
    });
  }

  async remove(id: string, hostId: string) {
    const event = await this.findOne(id);

    if (event.hostId !== hostId) {
      throw new ForbiddenException("You are not authorized to delete this event");
    }

    return this.prisma.event.delete({
      where: { id },
    });
  }

  async publish(id: string, hostId: string) {
    const event = await this.findOne(id);

    if (event.hostId !== hostId) {
      throw new ForbiddenException("You are not authorized to publish this event");
    }

    if (event.status === "PUBLISHED") {
      throw new BadRequestException("Event is already published");
    }

    // Update event status
    const updatedEvent = await this.prisma.event.update({
      where: { id },
      data: {
        status: "PUBLISHED",
        publishedAt: new Date(),
      },
    });

    // Create HOST_VENDOR thread for this event
    await this.threadsService.createThreadForEvent(id, "HOST_VENDOR");

    // Add host to the thread
    const thread = await this.prisma.communicationThread.findFirst({
      where: {
        eventId: id,
        type: "HOST_VENDOR",
      },
    });

    if (thread) {
      await this.threadsService.addParticipantToThread(thread.id, hostId);
    }

    return updatedEvent;
  }

  private validateMandatoryFields(dto: CreateEventDto | UpdateEventDto) {
    // For create, all these fields are required
    if ("name" in dto) {
      const mandatoryFields = [
        "name",
        "description",
        "startDate",
        "endDate",
        "location",
        "address",
        "city",
        "contactName",
        "contactEmail",
        "contactPhone",
      ];

      const missingFields = mandatoryFields.filter((field) => !dto[field as keyof CreateEventDto]);

      if (missingFields.length > 0) {
        throw new BadRequestException(
          `Missing mandatory fields: ${missingFields.join(", ")}`
        );
      }
    }
  }
}

