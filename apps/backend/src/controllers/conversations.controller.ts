import { Response } from 'express';
import { Conversation } from '../models/Conversation';
import { Message } from '../models/Message';
import { AppError } from '../middleware/errorHandler';
import type { AuthRequest } from '../middleware/auth';
import type { CreateConversationDto, SendMessageDto } from '@connectverse/shared';

export const createConversation = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { clientId, lawyerId, initialMessage }: CreateConversationDto = req.body;
    const userId = req.userId!;

    // Verify user is one of the participants
    if (userId !== clientId && userId !== lawyerId) {
      throw new AppError('Unauthorized', 403, 'UNAUTHORIZED');
    }

    // Check if conversation already exists
    const existingConversation = await Conversation.findOne({
      participants: { $all: [clientId, lawyerId] },
    });

    if (existingConversation) {
      res.json({
        success: true,
        data: existingConversation,
      });
      return;
    }

    // Create conversation
    const conversation = new Conversation({
      participants: [clientId, lawyerId],
      status: 'pending',
    });

    await conversation.save();

    // Send initial message if provided
    if (initialMessage) {
      const message = new Message({
        conversationId: conversation._id,
        from: clientId,
        to: lawyerId,
        type: 'text',
        content: initialMessage,
      });

      await message.save();

      conversation.lastMessage = initialMessage;
      await conversation.save();
    }

    res.status(201).json({
      success: true,
      data: conversation,
    });
  } catch (error) {
    throw error;
  }
};

export const getConversations = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId!;

    const conversations = await Conversation.find({
      participants: userId,
    })
      .populate('participants', '-passwordHash')
      .sort({ updatedAt: -1 });

    res.json({
      success: true,
      data: conversations,
    });
  } catch (error) {
    throw error;
  }
};

export const getConversationMessages = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.userId!;
    const { limit = 50, before } = req.query;

    // Verify user is participant
    const conversation = await Conversation.findById(id);
    if (!conversation) {
      throw new AppError('Conversation not found', 404, 'CONVERSATION_NOT_FOUND');
    }

    if (!conversation.participants.some((p) => p.toString() === userId)) {
      throw new AppError('Unauthorized', 403, 'UNAUTHORIZED');
    }

    // Build query
    const query: any = { conversationId: id };
    if (before) {
      query.createdAt = { $lt: new Date(before as string) };
    }

    const messages = await Message.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit as string))
      .populate('from', 'name avatarUrl')
      .populate('to', 'name avatarUrl');

    res.json({
      success: true,
      data: messages.reverse(),
    });
  } catch (error) {
    throw error;
  }
};

export const sendMessage = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.userId!;
    const { type, content, file } = req.body;

    // Verify user is participant
    const conversation = await Conversation.findById(id);
    if (!conversation) {
      throw new AppError('Conversation not found', 404, 'CONVERSATION_NOT_FOUND');
    }

    if (!conversation.participants.some((p) => p.toString() === userId)) {
      throw new AppError('Unauthorized', 403, 'UNAUTHORIZED');
    }

    // Get recipient
    const to = conversation.participants.find((p) => p.toString() !== userId);

    // Create message
    const message = new Message({
      conversationId: id,
      from: userId,
      to,
      type,
      content,
      file,
    });

    await message.save();

    // Update conversation
    if (content) {
      conversation.lastMessage = content;
    } else if (file) {
      conversation.lastMessage = `📎 ${file.filename}`;
    }
    conversation.updatedAt = new Date();
    await conversation.save();

    // Populate message
    await message.populate('from', 'name avatarUrl');
    await message.populate('to', 'name avatarUrl');

    res.status(201).json({
      success: true,
      data: message,
    });
  } catch (error) {
    throw error;
  }
};

