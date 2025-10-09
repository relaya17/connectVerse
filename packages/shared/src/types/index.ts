import { z } from 'zod';

// User Types
export const UserRoleSchema = z.enum(['client', 'lawyer', 'admin', 'guest']);
export type UserRole = z.infer<typeof UserRoleSchema>;

export interface Location {
  type: 'Point';
  coordinates: [number, number]; // [lng, lat]
  address?: string;
}

export interface User {
  _id: string;
  email: string;
  role: UserRole;
  name: string;
  avatarUrl?: string;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
  verified: boolean;
  language?: string;
  location?: Location;
  preferences?: {
    notifications: boolean;
  };
}

// Lawyer Types
export interface Lawyer {
  _id: string;
  userId: string;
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
  createdAt: Date;
  updatedAt: Date;
}

// Message Types
export const MessageTypeSchema = z.enum(['text', 'file']);
export type MessageType = z.infer<typeof MessageTypeSchema>;

export interface Message {
  _id: string;
  conversationId: string;
  from: string;
  to: string;
  type: MessageType;
  content?: string;
  file?: {
    url: string;
    filename: string;
    size: number;
    mimeType: string;
  };
  read: boolean;
  createdAt: Date;
}

// Conversation Types
export const ConversationStatusSchema = z.enum(['open', 'closed', 'pending']);
export type ConversationStatus = z.infer<typeof ConversationStatusSchema>;

export interface Conversation {
  _id: string;
  participants: string[];
  lastMessage?: string;
  caseId?: string;
  status: ConversationStatus;
  createdAt: Date;
  updatedAt: Date;
}

// File Types
export const FileAccessSchema = z.enum(['private', 'shared']);
export type FileAccess = z.infer<typeof FileAccessSchema>;

export interface File {
  _id: string;
  ownerId: string;
  conversationId?: string;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
  uploadedAt: Date;
  access: FileAccess;
}

// Auth DTOs
export const RegisterDtoSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(['client', 'lawyer']),
});

export type RegisterDto = z.infer<typeof RegisterDtoSchema>;

export const LoginDtoSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export type LoginDto = z.infer<typeof LoginDtoSchema>;

export interface AuthResponse {
  user: Omit<User, 'passwordHash'>;
  token: string;
  refreshToken?: string;
}

// Lawyer Search Params
export interface LawyerSearchParams {
  q?: string;
  specialty?: string;
  minRate?: number;
  maxRate?: number;
  lat?: number;
  lng?: number;
  radius?: number;
  page?: number;
  limit?: number;
}

// Conversation DTOs
export interface CreateConversationDto {
  clientId: string;
  lawyerId: string;
  initialMessage?: string;
}

export interface SendMessageDto {
  conversationId: string;
  to: string;
  type: MessageType;
  content?: string;
  file?: {
    url: string;
    filename: string;
    size: number;
    mimeType: string;
  };
}

// WebSocket Events
export interface SocketEvents {
  // Client to Server
  join: { conversationId: string };
  typing: { conversationId: string; isTyping: boolean };
  
  // Server to Client
  'message:new': { message: Message };
  'message:read': { messageId: string; conversationId: string };
  'conversation:update': { conversation: Conversation };
  'user:online': { userId: string };
  'user:offline': { userId: string };
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

