import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateMessageDto } from "./dto/create-message.dto";

@Injectable()
export class ThreadsService {
  constructor(private prisma: PrismaService) {}

  async getThreadsByEvent(eventId: string, userId: string) {
    // Verify event exists
    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!event) {
      throw new NotFoundException("Event not found");
    }

    // Get threads where user is a participant
    const threads = await this.prisma.communicationThread.findMany({
      where: {
        eventId,
        participants: {
          some: {
            userId,
            isActive: true,
          },
        },
      },
      include: {
        _count: {
          select: {
            messages: true,
            participants: true,
          },
        },
      },
      orderBy: {
        lastMessageAt: "desc",
      },
    });

    return threads.map((thread) => ({
      id: thread.id,
      type: thread.type,
      name: thread.name,
      description: thread.description,
      event: {
        id: event.id,
        name: event.name,
      },
      lastMessageAt: thread.lastMessageAt,
      messageCount: thread._count.messages,
      participantCount: thread._count.participants,
      createdAt: thread.createdAt,
      updatedAt: thread.updatedAt,
    }));
  }

  async getThreadById(threadId: string, userId: string, page: number = 1, limit: number = 50) {
    // Verify user is a participant
    const participant = await this.prisma.threadParticipant.findUnique({
      where: {
        threadId_userId: {
          threadId,
          userId,
        },
      },
    });

    if (!participant || !participant.isActive) {
      throw new ForbiddenException("You are not authorized to access this thread");
    }

    const skip = (page - 1) * limit;

    const [thread, messages, total] = await Promise.all([
      this.prisma.communicationThread.findUnique({
        where: { id: threadId },
        include: {
          event: {
            select: {
              id: true,
              name: true,
            },
          },
          _count: {
            select: {
              messages: true,
              participants: true,
            },
          },
        },
      }),
      this.prisma.message.findMany({
        where: { threadId },
        include: {
          sender: {
            select: {
              id: true,
              name: true,
              email: true,
              avatarUrl: true,
            },
          },
        },
        orderBy: {
          createdAt: "asc",
        },
        skip,
        take: limit,
      }),
      this.prisma.message.count({
        where: { threadId },
      }),
    ]);

    if (!thread) {
      throw new NotFoundException("Thread not found");
    }

    return {
      id: thread.id,
      type: thread.type,
      name: thread.name,
      description: thread.description,
      event: thread.event,
      messages,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: skip + limit < total,
        hasPrev: page > 1,
      },
    };
  }

  async createMessage(
    threadId: string,
    senderId: string,
    createMessageDto: CreateMessageDto
  ) {
    // Verify user is a participant
    const participant = await this.prisma.threadParticipant.findUnique({
      where: {
        threadId_userId: {
          threadId,
          userId: senderId,
        },
      },
    });

    if (!participant || !participant.isActive) {
      throw new ForbiddenException("You are not authorized to send messages to this thread");
    }

    // Create message
    const message = await this.prisma.message.create({
      data: {
        threadId,
        senderId,
        content: createMessageDto.content,
        imageUrl: createMessageDto.imageUrl,
      },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            email: true,
            avatarUrl: true,
          },
        },
      },
    });

    // Update thread's lastMessageAt
    await this.prisma.communicationThread.update({
      where: { id: threadId },
      data: { lastMessageAt: new Date() },
    });

    return message;
  }

  async joinThread(threadId: string, userId: string) {
    // Get thread to check type
    const thread = await this.prisma.communicationThread.findUnique({
      where: { id: threadId },
    });

    if (!thread) {
      throw new NotFoundException("Thread not found");
    }

    // Only ATTENDEE_COMMUNITY threads can be joined manually
    if (thread.type !== "ATTENDEE_COMMUNITY") {
      throw new ForbiddenException("This thread type cannot be joined manually");
    }

    // Check if already a participant
    const existingParticipant = await this.prisma.threadParticipant.findUnique({
      where: {
        threadId_userId: {
          threadId,
          userId,
        },
      },
    });

    if (existingParticipant) {
      if (existingParticipant.isActive) {
        throw new ForbiddenException("Already a participant in this thread");
      } else {
        // Reactivate participant
        await this.prisma.threadParticipant.update({
          where: { id: existingParticipant.id },
          data: { isActive: true },
        });
        return { message: "Joined thread successfully", threadId };
      }
    }

    // Create participant
    await this.prisma.threadParticipant.create({
      data: {
        threadId,
        userId,
        isActive: true,
      },
    });

    return { message: "Joined thread successfully", threadId };
  }

  async createThreadForEvent(eventId: string, type: "HOST_VENDOR" | "ATTENDEE_COMMUNITY") {
    // Check if thread already exists
    const existingThread = await this.prisma.communicationThread.findFirst({
      where: {
        eventId,
        type,
      },
    });

    if (existingThread) {
      return existingThread;
    }

    // Create thread
    const threadName = type === "HOST_VENDOR" ? "Vendor Coordination" : "Event Community";
    
    return this.prisma.communicationThread.create({
      data: {
        eventId,
        type,
        name: threadName,
      },
    });
  }

  async addParticipantToThread(threadId: string, userId: string) {
    // Check if already a participant
    const existingParticipant = await this.prisma.threadParticipant.findUnique({
      where: {
        threadId_userId: {
          threadId,
          userId,
        },
      },
    });

    if (existingParticipant) {
      if (existingParticipant.isActive) {
        return existingParticipant;
      } else {
        // Reactivate
        return this.prisma.threadParticipant.update({
          where: { id: existingParticipant.id },
          data: { isActive: true },
        });
      }
    }

    // Create participant
    return this.prisma.threadParticipant.create({
      data: {
        threadId,
        userId,
        isActive: true,
      },
    });
  }

  async getThreadParticipants(threadId: string) {
    const participants = await this.prisma.threadParticipant.findMany({
      where: {
        threadId,
        isActive: true,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            avatarUrl: true,
          },
        },
      },
    });

    return participants.map((p) => p.user);
  }
}

