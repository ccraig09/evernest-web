import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateApplicationDto } from "./dto/create-application.dto";
import { UpdateApplicationStatusDto } from "./dto/update-application-status.dto";
import { ThreadsService } from "../threads/threads.service";

@Injectable()
export class VendorApplicationsService {
  constructor(
    private prisma: PrismaService,
    private threadsService: ThreadsService
  ) {}

  async createApplication(
    vendorId: string,
    eventId: string,
    createApplicationDto: CreateApplicationDto
  ) {
    // Check if event exists
    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!event) {
      throw new NotFoundException("Event not found");
    }

    // Check if application already exists
    const existingApplication = await this.prisma.vendorApplication.findUnique({
      where: {
        vendorId_eventId: {
          vendorId,
          eventId,
        },
      },
    });

    if (existingApplication) {
      throw new ConflictException("Application already exists for this event");
    }

    // Create application
    return this.prisma.vendorApplication.create({
      data: {
        vendorId,
        eventId,
        businessName: createApplicationDto.businessName,
        description: createApplicationDto.description,
        productsServices: createApplicationDto.productsServices,
        setupNotes: createApplicationDto.setupNotes,
        specialRequirements: createApplicationDto.specialRequirements,
        status: "PENDING",
      },
      include: {
        vendor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        event: {
          select: {
            id: true,
            name: true,
            startDate: true,
            location: true,
          },
        },
      },
    });
  }

  async getApplicationsByEvent(eventId: string, hostId: string, status?: string) {
    // Verify event exists and belongs to host
    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!event) {
      throw new NotFoundException("Event not found");
    }

    if (event.hostId !== hostId) {
      throw new ForbiddenException("You are not authorized to view applications for this event");
    }

    // Build where clause
    const where: any = { eventId };
    if (status) {
      where.status = status;
    }

    return this.prisma.vendorApplication.findMany({
      where,
      include: {
        vendor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async getApplicationsByVendor(vendorId: string, status?: string) {
    const where: any = { vendorId };
    if (status) {
      where.status = status;
    }

    return this.prisma.vendorApplication.findMany({
      where,
      include: {
        event: {
          select: {
            id: true,
            name: true,
            startDate: true,
            location: true,
            city: true,
            state: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async getApplicationById(applicationId: string) {
    const application = await this.prisma.vendorApplication.findUnique({
      where: { id: applicationId },
      include: {
        vendor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        event: {
          select: {
            id: true,
            name: true,
            startDate: true,
            location: true,
          },
        },
      },
    });

    if (!application) {
      throw new NotFoundException("Application not found");
    }

    return application;
  }

  async approveApplication(
    applicationId: string,
    eventId: string,
    hostId: string
  ) {
    // Verify event ownership
    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!event) {
      throw new NotFoundException("Event not found");
    }

    if (event.hostId !== hostId) {
      throw new ForbiddenException("You are not authorized to approve applications for this event");
    }

    // Get application
    const application = await this.getApplicationById(applicationId);

    if (application.eventId !== eventId) {
      throw new ForbiddenException("Application does not belong to this event");
    }

    // Update application status
    const updatedApplication = await this.prisma.vendorApplication.update({
      where: { id: applicationId },
      data: {
        status: "APPROVED",
        reviewedAt: new Date(),
      },
      include: {
        vendor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        event: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    // Auto-add vendor to HOST_VENDOR thread
    const thread = await this.prisma.communicationThread.findFirst({
      where: {
        eventId: eventId,
        type: "HOST_VENDOR",
      },
    });

    if (thread) {
      await this.threadsService.addParticipantToThread(thread.id, application.vendorId);
    } else {
      // Create thread if it doesn't exist (shouldn't happen if event is published, but handle it)
      const newThread = await this.threadsService.createThreadForEvent(eventId, "HOST_VENDOR");
      await this.threadsService.addParticipantToThread(newThread.id, application.vendorId);
    }

    return updatedApplication;
  }

  async rejectApplication(
    applicationId: string,
    eventId: string,
    hostId: string,
    updateStatusDto?: UpdateApplicationStatusDto
  ) {
    // Verify event ownership
    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!event) {
      throw new NotFoundException("Event not found");
    }

    if (event.hostId !== hostId) {
      throw new ForbiddenException("You are not authorized to reject applications for this event");
    }

    // Get application
    const application = await this.getApplicationById(applicationId);

    if (application.eventId !== eventId) {
      throw new ForbiddenException("Application does not belong to this event");
    }

    // Update application status
    return this.prisma.vendorApplication.update({
      where: { id: applicationId },
      data: {
        status: "REJECTED",
        reviewedAt: new Date(),
      },
      include: {
        vendor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        event: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }
}

