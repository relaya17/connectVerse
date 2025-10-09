import mongoose, { Schema, Document } from 'mongoose';
import type { Conversation as IConversation, ConversationStatus } from '@connectverse/shared';

export interface ConversationDocument extends Omit<IConversation, '_id'>, Document {}

const conversationSchema = new Schema<ConversationDocument>(
  {
    participants: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
      },
    ],
    lastMessage: {
      type: String,
    },
    caseId: {
      type: Schema.Types.ObjectId,
    },
    status: {
      type: String,
      enum: ['open', 'closed', 'pending'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
conversationSchema.index({ participants: 1 });
conversationSchema.index({ status: 1 });
conversationSchema.index({ updatedAt: -1 });

// Validate that conversation has exactly 2 participants
conversationSchema.pre('save', function (next) {
  if (this.participants.length !== 2) {
    next(new Error('Conversation must have exactly 2 participants'));
  } else {
    next();
  }
});

export const Conversation = mongoose.model<ConversationDocument>(
  'Conversation',
  conversationSchema
);

