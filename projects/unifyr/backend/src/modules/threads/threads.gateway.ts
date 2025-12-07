import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { UseGuards } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { PrismaService } from "../../prisma/prisma.service";
import { ThreadsService } from "./threads.service";
import { CreateMessageDto } from "./dto/create-message.dto";

@WebSocketGateway({
  cors: {
    origin: "*",
  },
  namespace: "/threads",
})
export class ThreadsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
    private prisma: PrismaService,
    private threadsService: ThreadsService
  ) {}

  async handleConnection(client: Socket) {
    try {
      // Extract token from handshake auth or query
      const token = client.handshake.auth?.token || client.handshake.query?.token;

      if (!token) {
        client.disconnect();
        return;
      }

      // Verify JWT token
      const payload = await this.jwtService.verifyAsync(token as string, {
        secret: this.configService.get<string>("JWT_SECRET"),
      });

      // Store user info in socket data
      client.data.userId = payload.sub;
      client.data.userEmail = payload.email;
      client.data.userRole = payload.role;

      console.log(`Client connected: ${client.data.userId}`);
    } catch (error) {
      console.error("WebSocket connection error:", error);
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.data.userId}`);
  }

  @SubscribeMessage("join:thread")
  async handleJoinThread(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { threadId: string }
  ) {
    try {
      // Verify user is a participant
      const participant = await this.prisma.threadParticipant.findUnique({
        where: {
          threadId_userId: {
            threadId: data.threadId,
            userId: client.data.userId,
          },
        },
      });

      if (!participant || !participant.isActive) {
        client.emit("error", { message: "Not authorized to join this thread" });
        return;
      }

      // Join room for this thread
      client.join(`thread:${data.threadId}`);
      client.emit("joined:thread", { threadId: data.threadId });
    } catch (error) {
      client.emit("error", { message: "Failed to join thread" });
    }
  }

  @SubscribeMessage("leave:thread")
  async handleLeaveThread(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { threadId: string }
  ) {
    client.leave(`thread:${data.threadId}`);
    client.emit("left:thread", { threadId: data.threadId });
  }

  @SubscribeMessage("message:send")
  async handleSendMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { threadId: string; message: CreateMessageDto }
  ) {
    try {
      // Create message via service
      const message = await this.threadsService.createMessage(
        data.threadId,
        client.data.userId,
        data.message
      );

      // Broadcast to all clients in the thread room
      this.server.to(`thread:${data.threadId}`).emit("message:new", {
        threadId: data.threadId,
        message,
      });

      // Also emit thread update
      this.server.to(`thread:${data.threadId}`).emit("thread:updated", {
        threadId: data.threadId,
        lastMessageAt: new Date(),
      });
    } catch (error) {
      client.emit("error", { message: "Failed to send message" });
    }
  }

  // Method to broadcast message updates (called from service)
  broadcastNewMessage(threadId: string, message: any) {
    this.server.to(`thread:${threadId}`).emit("message:new", {
      threadId,
      message,
    });
  }

  // Method to broadcast thread updates
  broadcastThreadUpdate(threadId: string, update: any) {
    this.server.to(`thread:${threadId}`).emit("thread:updated", {
      threadId,
      ...update,
    });
  }
}

