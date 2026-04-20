import mongoose, { Schema, Document, Types } from 'mongoose';

export interface LawyerDocument extends Document {
  userId: Types.ObjectId;
  bio: string;
  specialties: string[];
  rates: {
    hourly?: number;
    consultation?: number;
  };
  availability?: Array<{ day: string; from: string; to: string }>;
  regionsServed: string[];
  rating?: number;
  certifications?: string[];
  documents?: Array<{ name: string; url: string; uploadedAt: Date }>;
}

const lawyerSchema = new Schema<LawyerDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    bio: {
      type: String,
      required: true,
      maxlength: 2000,
    },
    specialties: {
      type: [String],
      required: true,
      validate: {
        validator: (v: string[]) => v.length > 0,
        message: 'At least one specialty is required',
      },
    },
    rates: {
      hourly: {
        type: Number,
        min: 0,
      },
      consultation: {
        type: Number,
        min: 0,
      },
    },
    availability: [
      {
        day: {
          type: String,
          enum: ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'],
        },
        from: String,
        to: String,
      },
    ],
    regionsServed: {
      type: [String],
      default: [],
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    certifications: {
      type: [String],
      default: [],
    },
    documents: [
      {
        name: String,
        url: String,
        uploadedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Indexes
lawyerSchema.index({ userId: 1 });
lawyerSchema.index({ specialties: 1 });
lawyerSchema.index({ 'rates.hourly': 1 });
lawyerSchema.index({ rating: -1 });

export const Lawyer = mongoose.model<LawyerDocument>('Lawyer', lawyerSchema);

