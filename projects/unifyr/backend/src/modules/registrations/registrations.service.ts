import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateRegistrationDto } from "./dto/create-registration.dto";
import { ThreadsService } from "../threads/threads.service";

@Injectable()
export class RegistrationsService {
  constructor(
    private prisma: PrismaService,
    private threadsService: ThreadsService
  ) {}

  async registerForEvent(
    attendeeId: string,
    eventId: string,
    createRegistrationDto: CreateRegistrationDto
  ) {
    // Check if event exists
    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!event) {
      throw new NotFoundException("Event not found");
    }

    // Check if already registered
    const existingRegistration = await this.prisma.eventRegistration.findUnique({
      where: {
        attendeeId_eventId: {
          attendeeId,
          eventId,
        },
      },
    });

    if (existingRegistration) {
      throw new ConflictException("Already registered for this event");
    }

    // Create registration
    const registration = await this.prisma.eventRegistration.create({
      data: {
        attendeeId,
        eventId,
        rsvpStatus: createRegistrationDto.rsvpStatus,
        ticketCount: createRegistrationDto.ticketCount,
        optedIntoCommunityChat: createRegistrationDto.optedIntoCommunityChat || false,
      },
      include: {
        attendee: {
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

    // If optedIntoCommunityChat is true, add attendee to ATTENDEE_COMMUNITY thread
    if (createRegistrationDto.optedIntoCommunityChat) {
      let thread = await this.prisma.communicationThread.findFirst({
        where: {
          eventId,
          type: "ATTENDEE_COMMUNITY",
        },
      });

      if (!thread) {
        // Create thread if it doesn't exist
        thread = await this.threadsService.createThreadForEvent(eventId, "ATTENDEE_COMMUNITY");
      }

      await this.threadsService.addParticipantToThread(thread.id, attendeeId);
    }

    return registration;
  }

  async cancelRegistration(attendeeId: string, eventId: string) {
    const registration = await this.prisma.eventRegistration.findUnique({
      where: {
        attendeeId_eventId: {
          attendeeId,
          eventId,
        },
      },
    });

    if (!registration) {
      throw new NotFoundException("Registration not found");
    }

    if (registration.attendeeId !== attendeeId) {
      throw new ForbiddenException("You are not authorized to cancel this registration");
    }

    await this.prisma.eventRegistration.delete({
      where: {
        attendeeId_eventId: {
          attendeeId,
          eventId,
        },
      },
    });

    return { message: "Registration cancelled successfully" };
  }

  async getRegistrationsByAttendee(attendeeId: string) {
    return this.prisma.eventRegistration.findMany({
      where: { attendeeId },
      include: {
        event: {
          select: {
            id: true,
            name: true,
            startDate: true,
            endDate: true,
            location: true,
            city: true,
            state: true,
            status: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async getRegistrationsByEvent(eventId: string, hostId: string) {
    // Verify event exists and belongs to host
    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!event) {
      throw new NotFoundException("Event not found");
    }

    if (event.hostId !== hostId) {
      throw new ForbiddenException("You are not authorized to view registrations for this event");
    }

    return this.prisma.eventRegistration.findMany({
      where: { eventId },
      include: {
        attendee: {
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

  async updateRegistrationStatus(
    registrationId: string,
    attendeeId: string,
    rsvpStatus: "CONFIRMED" | "MAYBE" | "CANCELLED"
  ) {
    const registration = await this.prisma.eventRegistration.findUnique({
      where: { id: registrationId },
    });

    if (!registration) {
      throw new NotFoundException("Registration not found");
    }

    if (registration.attendeeId !== attendeeId) {
      throw new ForbiddenException("You are not authorized to update this registration");
    }

    return this.prisma.eventRegistration.update({
      where: { id: registrationId },
      data: { rsvpStatus },
      include: {
        event: {
          select: {
            id: true,
            name: true,
            startDate: true,
          },
        },
      },
    });
  }
}

