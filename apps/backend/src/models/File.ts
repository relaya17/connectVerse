import mongoose, { Schema, Document, Types } from 'mongoose';
import type { FileAccess } from '@connectverse/shared';

export interface FileDocument extends Document {
  ownerId: Types.ObjectId;
  conversationId?: Types.ObjectId;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
  uploadedAt: Date;
  access: FileAccess;
}

const fileSchema = new Schema<FileDocument>(
  {
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    conversationId: {
      type: Schema.Types.ObjectId,
      ref: 'Conversation',
    },
    url: {
      type: String,
      required: true,
    },
    filename: {
      type: String,
      required: true,
    },
    mimeType: {
      type: String,
      required: true,
    },
    size: {
      type: Number,
      required: true,
    },
    uploadedAt: {
      type: Date,
      default: Date.now,
    },
    access: {
      type: String,
      enum: ['private', 'shared'],
      default: 'private',
    },
  },
  {
    timestamps: false,
  }
);

// Indexes
fileSchema.index({ ownerId: 1 });
fileSchema.index({ conversationId: 1 });
fileSchema.index({ uploadedAt: -1 });

export const File = mongoose.model<FileDocument>('File', fileSchema);

