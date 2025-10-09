import mongoose, { Schema, Document } from 'mongoose';
import type { File as IFile, FileAccess } from '@connectverse/shared';

export interface FileDocument extends Omit<IFile, '_id'>, Document {}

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

