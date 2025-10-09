import mongoose, { Schema, Document } from 'mongoose';
import type { Message as IMessage, MessageType } from '@connectverse/shared';

export interface MessageDocument extends Omit<IMessage, '_id'>, Document {}

const messageSchema = new Schema<MessageDocument>(
  {
    conversationId: {
      type: Schema.Types.ObjectId,
      ref: 'Conversation',
      required: true,
    },
    from: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    to: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['text', 'file'],
      required: true,
    },
    content: {
      type: String,
    },
    file: {
      url: String,
      filename: String,
      size: Number,
      mimeType: String,
    },
    read: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
messageSchema.index({ conversationId: 1, createdAt: -1 });
messageSchema.index({ from: 1 });
messageSchema.index({ to: 1, read: 1 });

export const Message = mongoose.model<MessageDocument>('Message', messageSchema);

