# ConnectVerse - Architecture Documentation

## System Overview

ConnectVerse is a full-stack platform built as a monorepo with three main applications and a shared types package.

```
┌─────────────────────────────────────────────────────────────┐
│                     ConnectVerse System                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │              │    │              │    │              │  │
│  │   Web App    │◄───┤   Backend    │───►│  Mobile App  │  │
│  │  (React +    │    │  (Node.js +  │    │ (RN + Expo)  │  │
│  │   Vite)      │    │   Express)   │    │              │  │
│  │              │    │              │    │              │  │
│  └──────────────┘    └──────────────┘    └──────────────┘  │
│         │                    │                    │          │
│         │                    │                    │          │
│         └────────────────────┴────────────────────┘          │
│                              │                               │
│                              ▼                               │
│                     ┌──────────────┐                        │
│                     │   Shared     │                        │
│                     │   Types      │                        │
│                     └──────────────┘                        │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Technology Stack

### Backend Layer

**Framework:** Node.js + Express.js + TypeScript

**Database:** MongoDB with Mongoose ODM

**Authentication:** JWT (Access + Refresh Tokens)

**Real-time:** Socket.IO for WebSocket connections

**File Storage:** AWS S3 / Local (development)

**Key Libraries:**
- `express` - HTTP server
- `mongoose` - MongoDB ODM
- `socket.io` - WebSocket
- `jsonwebtoken` - JWT auth
- `bcryptjs` - Password hashing
- `multer` - File uploads
- `helmet` - Security headers
- `express-rate-limit` - Rate limiting
- `cors` - CORS handling

### Web Frontend Layer

**Framework:** React 18 + TypeScript

**Build Tool:** Vite

**Routing:** React Router v6

**State Management:** Zustand

**Data Fetching:** TanStack Query (React Query)

**Styling:** Tailwind CSS

**Real-time:** Socket.IO Client

**Key Libraries:**
- `react-router-dom` - Routing
- `@tanstack/react-query` - Server state
- `zustand` - Client state
- `axios` - HTTP client
- `react-hook-form` - Forms
- `zod` - Validation
- `date-fns` - Date utilities

### Mobile Frontend Layer

**Framework:** React Native + TypeScript

**Platform:** Expo

**Navigation:** React Navigation

**State Management:** Zustand

**Data Fetching:** TanStack Query

**Storage:** AsyncStorage

**Key Libraries:**
- `@react-navigation/native` - Navigation
- `@tanstack/react-query` - Server state
- `zustand` - Client state
- `axios` - HTTP client
- `expo-image-picker` - Image picker
- `expo-document-picker` - Document picker

### Shared Package

**Purpose:** Shared TypeScript types and utilities

**Validation:** Zod schemas

**Exports:**
- Type definitions (User, Lawyer, Message, etc.)
- Validation schemas
- Common interfaces

## Data Flow

### 1. Authentication Flow

```
┌────────┐                           ┌─────────┐
│ Client │                           │ Backend │
└───┬────┘                           └────┬────┘
    │                                     │
    │  POST /api/auth/register            │
    │  { email, password, name, role }    │
    ├────────────────────────────────────►│
    │                                     │
    │                                     │ Hash password
    │                                     │ Save to DB
    │                                     │ Generate JWT
    │                                     │
    │  { user, token, refreshToken }      │
    │◄────────────────────────────────────┤
    │                                     │
    │  Store in localStorage/AsyncStorage │
    │                                     │
```

### 2. Real-time Chat Flow

```
┌────────┐                  ┌─────────┐                  ┌────────┐
│ User A │                  │ Backend │                  │ User B │
└───┬────┘                  └────┬────┘                  └───┬────┘
    │                            │                           │
    │  WebSocket connect         │  WebSocket connect        │
    ├───────────────────────────►│◄──────────────────────────┤
    │                            │                           │
    │  join({conversationId})    │                           │
    ├───────────────────────────►│                           │
    │                            │                           │
    │  send message              │                           │
    ├───────────────────────────►│                           │
    │                            │  Save to DB               │
    │                            │  emit('message:new')      │
    │                            ├──────────────────────────►│
    │                            │                           │
    │  emit('message:new')       │                           │
    │◄───────────────────────────┤                           │
```

### 3. File Upload Flow

```
┌────────┐                  ┌─────────┐                  ┌─────┐
│ Client │                  │ Backend │                  │ S3  │
└───┬────┘                  └────┬────┘                  └──┬──┘
    │                            │                          │
    │  POST /api/files/upload    │                          │
    │  (multipart/form-data)     │                          │
    ├───────────────────────────►│                          │
    │                            │                          │
    │                            │  Validate file           │
    │                            │  Upload to S3            │
    │                            ├─────────────────────────►│
    │                            │                          │
    │                            │  Get URL                 │
    │                            │◄─────────────────────────┤
    │                            │  Save metadata to DB     │
    │                            │                          │
    │  { url, filename, ... }    │                          │
    │◄───────────────────────────┤                          │
```

## Database Schema

### Collections

#### users
```javascript
{
  _id: ObjectId,
  email: String (unique),
  passwordHash: String,
  role: Enum['client', 'lawyer', 'admin'],
  name: String,
  avatarUrl: String,
  phone: String,
  verified: Boolean,
  language: String,
  location: {
    type: 'Point',
    coordinates: [Number, Number]
  },
  preferences: {
    notifications: Boolean
  },
  createdAt: Date,
  updatedAt: Date
}
```

#### lawyers
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: users),
  bio: String,
  specialties: [String],
  rates: {
    hourly: Number,
    consultation: Number
  },
  availability: [{
    day: String,
    from: String,
    to: String
  }],
  regionsServed: [String],
  rating: Number,
  certifications: [String],
  documents: [{
    name: String,
    url: String,
    uploadedAt: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

#### conversations
```javascript
{
  _id: ObjectId,
  participants: [ObjectId] (ref: users),
  lastMessage: String,
  caseId: ObjectId,
  status: Enum['open', 'closed', 'pending'],
  createdAt: Date,
  updatedAt: Date
}
```

#### messages
```javascript
{
  _id: ObjectId,
  conversationId: ObjectId (ref: conversations),
  from: ObjectId (ref: users),
  to: ObjectId (ref: users),
  type: Enum['text', 'file'],
  content: String,
  file: {
    url: String,
    filename: String,
    size: Number,
    mimeType: String
  },
  read: Boolean,
  createdAt: Date
}
```

#### files
```javascript
{
  _id: ObjectId,
  ownerId: ObjectId (ref: users),
  conversationId: ObjectId (ref: conversations),
  url: String,
  filename: String,
  mimeType: String,
  size: Number,
  access: Enum['private', 'shared'],
  uploadedAt: Date
}
```

## Security Considerations

### 1. Authentication
- JWT tokens with short expiration (15 minutes)
- Refresh tokens for long-term sessions
- HTTP-only cookies for refresh tokens (web)
- Secure storage (AsyncStorage encrypted for mobile)

### 2. Authorization
- Role-based access control (RBAC)
- Middleware checks for protected routes
- Socket.IO authentication on connection

### 3. Data Protection
- Password hashing with bcrypt (10 rounds)
- HTTPS only in production
- CORS configuration
- Rate limiting on sensitive endpoints

### 4. File Security
- File type validation
- File size limits (20MB)
- Virus scanning (optional, with ClamAV)
- Access control on file downloads

## Scalability Considerations

### Horizontal Scaling
- Stateless backend (JWT auth)
- Socket.IO with Redis adapter for multi-instance
- Load balancer (Nginx / AWS ALB)

### Database Optimization
- Indexes on frequently queried fields
- Pagination for large result sets
- Query optimization with Mongoose

### Caching Strategy
- Redis for session data
- CDN for static assets
- Browser caching headers

### Monitoring
- Sentry for error tracking
- Prometheus + Grafana for metrics
- Application logs (Morgan)

## Deployment Architecture

```
┌─────────────────────────────────────────────────┐
│                    Internet                      │
└────────────────────┬────────────────────────────┘
                     │
          ┌──────────▼──────────┐
          │   Load Balancer     │
          │   (Nginx / ALB)     │
          └──────────┬──────────┘
                     │
       ┌─────────────┴─────────────┐
       │                           │
┌──────▼──────┐            ┌───────▼──────┐
│  Backend    │            │   Backend    │
│  Instance 1 │            │   Instance 2 │
└──────┬──────┘            └───────┬──────┘
       │                           │
       └─────────────┬─────────────┘
                     │
            ┌────────▼────────┐
            │    MongoDB      │
            │    (Atlas)      │
            └─────────────────┘

┌──────────────────┐          ┌──────────────────┐
│   Web Frontend   │          │  Mobile Apps     │
│   (Vercel)       │          │  (App Stores)    │
└──────────────────┘          └──────────────────┘
```

## Future Enhancements

1. **Microservices Architecture**
   - Separate chat service
   - Separate file service
   - API Gateway

2. **Advanced Features**
   - Video calls (WebRTC)
   - Payment integration
   - Calendar/scheduling
   - Document signing
   - Reviews and ratings

3. **Performance**
   - GraphQL API
   - Server-side rendering (Next.js)
   - Service workers for offline
   - Push notifications

4. **Analytics**
   - User behavior tracking
   - Performance monitoring
   - Business intelligence dashboard

## Development Workflow

1. Feature branches from `main`
2. Pull requests with code review
3. Automated tests (CI/CD)
4. Staging environment
5. Production deployment

## Monitoring & Logging

- **Application Logs:** Morgan (HTTP), Winston (application)
- **Error Tracking:** Sentry
- **Performance:** New Relic / DataDog
- **Uptime:** Pingdom / UptimeRobot

