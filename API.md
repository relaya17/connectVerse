# ConnectVerse API Documentation

Base URL: `http://localhost:5000/api` (development)

All requests return JSON. All POST/PUT requests expect `Content-Type: application/json`.

## Table of Contents

- [Authentication](#authentication)
- [Lawyers](#lawyers)
- [Conversations](#conversations)
- [Files](#files)
- [WebSocket](#websocket)
- [Error Handling](#error-handling)

---

## Authentication

### Register User

**POST** `/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123",
  "role": "client"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "64d...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "client",
      "verified": false,
      "createdAt": "2024-01-01T00:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

---

### Login

**POST** `/auth/login`

Authenticate a user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "user": { ... },
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

---

### Refresh Token

**POST** `/auth/refresh`

Get a new access token using a refresh token.

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

---

### Get Profile

**GET** `/auth/profile`

Get the current authenticated user's profile.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "64d...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "client",
    ...
  }
}
```

---

## Lawyers

### Search Lawyers

**GET** `/lawyers`

Search and filter lawyers.

**Query Parameters:**
- `q` (string, optional) - Search query
- `specialty` (string, optional) - Filter by specialty
- `minRate` (number, optional) - Minimum hourly rate
- `maxRate` (number, optional) - Maximum hourly rate
- `lat` (number, optional) - Latitude for location search
- `lng` (number, optional) - Longitude for location search
- `radius` (number, optional) - Radius in km
- `page` (number, optional, default: 1) - Page number
- `limit` (number, optional, default: 20) - Results per page

**Example:**
```
GET /lawyers?specialty=family&minRate=300&maxRate=800&page=1&limit=10
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "data": [
      {
        "_id": "64d...",
        "userId": {
          "_id": "64d...",
          "name": "Sarah Cohen",
          "email": "sarah@example.com",
          "avatarUrl": "https://..."
        },
        "bio": "Experienced family law attorney...",
        "specialties": ["family", "divorce"],
        "rates": {
          "hourly": 500,
          "consultation": 200
        },
        "rating": 4.8,
        "regionsServed": ["Tel Aviv", "Jerusalem"],
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 45,
      "totalPages": 5
    }
  }
}
```

---

### Get Lawyer by ID

**GET** `/lawyers/:id`

Get detailed information about a specific lawyer.

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "64d...",
    "userId": { ... },
    "bio": "...",
    "specialties": ["family", "divorce"],
    "rates": {
      "hourly": 500,
      "consultation": 200
    },
    "availability": [
      {
        "day": "sunday",
        "from": "09:00",
        "to": "17:00"
      }
    ],
    "rating": 4.8,
    "certifications": ["Bar Association License"],
    "documents": [
      {
        "name": "License.pdf",
        "url": "https://...",
        "uploadedAt": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

---

### Create Lawyer Profile

**POST** `/lawyers`

Create a lawyer profile (requires authentication with `lawyer` role).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "bio": "Experienced family law attorney with 10+ years...",
  "specialties": ["family", "divorce"],
  "rates": {
    "hourly": 500,
    "consultation": 200
  },
  "availability": [
    {
      "day": "sunday",
      "from": "09:00",
      "to": "17:00"
    }
  ],
  "regionsServed": ["Tel Aviv", "Jerusalem"],
  "certifications": ["Bar Association License"]
}
```

**Response:** `201 Created`

---

### Update Lawyer Profile

**PUT** `/lawyers/:id`

Update a lawyer profile (requires authentication, must be profile owner).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:** (partial updates allowed)
```json
{
  "bio": "Updated bio...",
  "rates": {
    "hourly": 550
  }
}
```

**Response:** `200 OK`

---

## Conversations

### Create Conversation

**POST** `/conversations`

Start a new conversation between a client and a lawyer.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "clientId": "64d...",
  "lawyerId": "64d...",
  "initialMessage": "Hello, I need help with..."
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "64d...",
    "participants": ["64d...", "64d..."],
    "lastMessage": "Hello, I need help with...",
    "status": "pending",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### Get Conversations

**GET** `/conversations`

Get all conversations for the authenticated user.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "64d...",
      "participants": [
        {
          "_id": "64d...",
          "name": "John Doe",
          "avatarUrl": "https://..."
        },
        {
          "_id": "64d...",
          "name": "Sarah Cohen",
          "avatarUrl": "https://..."
        }
      ],
      "lastMessage": "Thank you for your help",
      "status": "open",
      "updatedAt": "2024-01-02T10:30:00.000Z"
    }
  ]
}
```

---

### Get Conversation Messages

**GET** `/conversations/:id/messages`

Get messages in a conversation.

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `limit` (number, optional, default: 50) - Number of messages
- `before` (date, optional) - Get messages before this timestamp

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "64d...",
      "conversationId": "64d...",
      "from": {
        "_id": "64d...",
        "name": "John Doe",
        "avatarUrl": "https://..."
      },
      "to": {
        "_id": "64d...",
        "name": "Sarah Cohen",
        "avatarUrl": "https://..."
      },
      "type": "text",
      "content": "Hello, I need help with my case",
      "read": true,
      "createdAt": "2024-01-01T10:00:00.000Z"
    }
  ]
}
```

---

### Send Message

**POST** `/conversations/:id/messages`

Send a message in a conversation.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**

For text message:
```json
{
  "type": "text",
  "content": "Thank you for your help"
}
```

For file message:
```json
{
  "type": "file",
  "file": {
    "url": "https://...",
    "filename": "document.pdf",
    "size": 1024000,
    "mimeType": "application/pdf"
  }
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "64d...",
    "conversationId": "64d...",
    "from": { ... },
    "to": { ... },
    "type": "text",
    "content": "Thank you for your help",
    "read": false,
    "createdAt": "2024-01-02T11:00:00.000Z"
  }
}
```

---

## Files

### Upload File

**POST** `/files/upload`

Upload a file.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Request Body:**
- `file` (file) - The file to upload
- `conversationId` (string, optional) - Associated conversation

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "id": "64d...",
    "url": "https://...",
    "filename": "document.pdf",
    "size": 1024000,
    "mimeType": "application/pdf"
  }
}
```

---

### Download File

**GET** `/files/:id/download`

Get download URL for a file.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "url": "https://signed-url..."
  }
}
```

---

## WebSocket

### Connection

Connect to WebSocket server:

```javascript
const socket = io('http://localhost:5000', {
  auth: {
    token: 'your-jwt-token'
  }
});
```

### Events

#### Client → Server

**join** - Join a conversation room
```javascript
socket.emit('join', { conversationId: '64d...' });
```

**typing** - Send typing indicator
```javascript
socket.emit('typing', {
  conversationId: '64d...',
  isTyping: true
});
```

**message:read** - Mark message as read
```javascript
socket.emit('message:read', { messageId: '64d...' });
```

#### Server → Client

**message:new** - New message received
```javascript
socket.on('message:new', (data) => {
  console.log('New message:', data.message);
});
```

**message:read** - Message was read
```javascript
socket.on('message:read', (data) => {
  console.log('Message read:', data.messageId);
});
```

**typing** - User is typing
```javascript
socket.on('typing', (data) => {
  console.log('User typing:', data.userId, data.isTyping);
});
```

---

## Error Handling

All errors follow this format:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message"
  }
}
```

### Common Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `NO_TOKEN` | 401 | No authentication token provided |
| `INVALID_TOKEN` | 401 | Token is invalid or expired |
| `FORBIDDEN` | 403 | User doesn't have permission |
| `NOT_FOUND` | 404 | Resource not found |
| `VALIDATION_ERROR` | 400 | Request validation failed |
| `USER_EXISTS` | 409 | User already exists |
| `INVALID_CREDENTIALS` | 401 | Wrong email or password |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |

### HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `429` - Too Many Requests
- `500` - Internal Server Error

