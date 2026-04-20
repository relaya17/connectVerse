import mongoose, { Schema, Document, Types } from 'mongoose';
import type { MessageType } from '@connectverse/shared';

export interface MessageDocument extends Document {
  conversationId: Types.ObjectId;
  from: Types.ObjectId;
  to: Types.ObjectId;
  type: MessageType;
  content?: string;
  file?: {
    url: string;
    filename: string;
    size: number;
    mimeType: string;
  };
  read: boolean;
}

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

