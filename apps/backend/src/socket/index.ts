import { Server as HTTPServer } from 'http';
import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import { Message } from '../models/Message';
import { Conversation } from '../models/Conversation';
import type { SocketEvents } from '@connectverse/shared';

interface AuthSocket extends Socket {
  userId?: string;
  userRole?: string;
}

export const initializeSocket = (httpServer: HTTPServer): Server => {
  const io = new Server(httpServer, {
    cors: {
      origin: config.cors.origin,
      credentials: true,
    },
  });

  // Authentication middleware
  io.use((socket: AuthSocket, next) => {
    try {
      const token = socket.handshake.auth.token;

      if (!token) {
        return next(new Error('Authentication error'));
      }

      const decoded = jwt.verify(token, config.jwt.secret) as {
        userId: string;
        role: string;
      };

      socket.userId = decoded.userId;
      socket.userRole = decoded.role;

      next();
    } catch (error) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket: AuthSocket) => {
    console.log(`✅ User connected: ${socket.userId}`);

    // Join user's personal room
    socket.join(`user:${socket.userId}`);

    // Join conversation room
    socket.on('join', async ({ conversationId }: { conversationId: string }) => {
      try {
        // Verify user is participant
        const conversation = await Conversation.findById(conversationId);
        if (
          !conversation ||
          !conversation.participants.some((p) => p.toString() === socket.userId)
        ) {
          socket.emit('error', { message: 'Unauthorized' });
          return;
        }

        socket.join(`conversation:${conversationId}`);
        console.log(`User ${socket.userId} joined conversation ${conversationId}`);
      } catch (error) {
        console.error('Error joining conversation:', error);
        socket.emit('error', { message: 'Failed to join conversation' });
      }
    });

    // Handle typing indicator
    socket.on(
      'typing',
      ({ conversationId, isTyping }: { conversationId: string; isTyping: boolean }) => {
        socket.to(`conversation:${conversationId}`).emit('typing', {
          userId: socket.userId,
          isTyping,
        });
      }
    );

    // Handle message read
    socket.on('message:read', async ({ messageId }: { messageId: string }) => {
      try {
        const message = await Message.findById(messageId);
        if (message && message.to.toString() === socket.userId) {
          message.read = true;
          await message.save();

          // Notify sender
          socket.to(`user:${message.from}`).emit('message:read', {
            messageId,
            conversationId: message.conversationId,
          });
        }
      } catch (error) {
        console.error('Error marking message as read:', error);
      }
    });

    socket.on('disconnect', () => {
      console.log(`❌ User disconnected: ${socket.userId}`);
    });
  });

  return io;
};

// Helper function to emit message to conversation
export const emitMessage = (io: Server, conversationId: string, message: any) => {
  io.to(`conversation:${conversationId}`).emit('message:new', { message });
};

