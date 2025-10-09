# ConnectVerse - פלטפורמת התאמה בין לקוחות לעורכי דין

> **מערכת מתקדמת המאפשרת ללקוחות למצוא עורכי דין לפי קריטריונים ולתקשר איתם באופן מאובטח**

## 🚀 התחלה מהירה

### הרצה מהירה (Windows)

```bash
# הרץ את הסקריפט המוכן
.\start-dev.bat
```

**שים לב:** Backend מצריך MongoDB. ראה [MONGODB_SETUP.md](./MONGODB_SETUP.md) להוראות התקנה.

### הרצה ידנית

```bash
# התקן dependencies
pnpm install

# הרץ Frontend + Backend
pnpm dev

# Frontend בלבד
pnpm dev:web

# Backend בלבד
pnpm dev:backend
```

**פורטים:**
- 🌐 Frontend: http://localhost:5173
- 🔧 Backend: http://localhost:6000

---

## 📋 תוכן עניינים

- [סקירה כללית](#סקירה-כללית)
- [טכנולוגיות](#טכנולוגיות)
- [מבנה הפרויקט](#מבנה-הפרויקט)
- [התקנה והרצה](#התקנה-והרצה)
- [תכונות עיקריות](#תכונות-עיקריות)
- [API Documentation](#api-documentation)
- [פרסום](#פרסום)
- [תרומה](#תרומה)

## 🎯 סקירה כללית

ConnectVerse היא פלטפורמה דיגיטלית המחברת בין לקוחות לעורכי דין בצורה חכמה ויעילה. המערכת כוללת:

- **Web Application** - אפליקציית ווב רספונסיבית עם תמיכה מלאה ב-RTL (עברית)
- **Mobile Application** - אפליקציית מובייל ל-iOS ו-Android מבוססת React Native + Expo
- **Backend API** - שרת Node.js מאובטח עם תמיכה ב-WebSocket לתקשורת בזמן אמת

### תכונות מרכזיות

✅ הרשמה והתחברות מאובטחת (JWT)  
✅ חיפוש מתקדם של עורכי דין לפי תחום, מחיר, אזור ודירוג  
✅ פרופילים מפורטים לעורכי דין  
✅ צ׳אט בזמן אמת (Socket.IO)  
✅ העלאת והורדת קבצים מאובטחת  
✅ מערכת התראות  
✅ תמיכה מלאה בעברית (RTL)  
✅ תמיכה במובייל וווב  

## 🛠 טכנולוגיות

### Backend
- **Node.js** v18+ & **TypeScript**
- **Express.js** - Web framework
- **MongoDB** + **Mongoose** - Database
- **Socket.IO** - Real-time communication
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File uploads
- **AWS S3** - File storage (optional)

### Web Frontend
- **React** 18 + **TypeScript**
- **Vite** - Build tool
- **React Router** - Routing
- **TanStack Query** - Data fetching
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Socket.IO Client** - WebSocket
- **Axios** - HTTP client

### Mobile Frontend
- **React Native** + **TypeScript**
- **Expo** ~50.0 - Development platform
- **React Navigation** - Navigation
- **TanStack Query** - Data fetching
- **Zustand** - State management
- **AsyncStorage** - Local storage

### Shared Package
- **TypeScript** - Type definitions
- **Zod** - Schema validation

## 📁 מבנה הפרויקט

```
connectverse/
├── apps/
│   ├── backend/              # Node.js Backend Server
│   │   ├── src/
│   │   │   ├── config/       # Configuration files
│   │   │   ├── controllers/  # Request handlers
│   │   │   ├── middleware/   # Express middleware
│   │   │   ├── models/       # Mongoose models
│   │   │   ├── routes/       # API routes
│   │   │   ├── socket/       # Socket.IO handlers
│   │   │   ├── app.ts        # Express app setup
│   │   │   └── server.ts     # Server entry point
│   │   ├── .env.example
│   │   └── package.json
│   │
│   ├── web/                  # React Web Application
│   │   ├── src/
│   │   │   ├── components/   # Reusable components
│   │   │   ├── lib/          # Utilities (API, Socket)
│   │   │   ├── pages/        # Page components
│   │   │   ├── store/        # State management
│   │   │   ├── App.tsx
│   │   │   └── main.tsx
│   │   ├── index.html
│   │   └── package.json
│   │
│   └── mobile/               # React Native Mobile App
│       ├── src/
│       │   ├── lib/          # Utilities
│       │   ├── navigation/   # Navigation setup
│       │   ├── screens/      # Screen components
│       │   └── store/        # State management
│       ├── App.tsx
│       ├── app.json
│       └── package.json
│
├── packages/
│   └── shared/               # Shared TypeScript Types
│       ├── src/
│       │   └── types/
│       └── package.json
│
├── .gitignore
├── .prettierrc
├── package.json              # Root package.json (workspaces)
└── README.md
```

## 🚀 התקנה והרצה

### דרישות מקדימות

- **Node.js** >= 18.0.0
- **pnpm** >= 8.0.0 (מומלץ) או npm/yarn
- **MongoDB** (מקומי או MongoDB Atlas)
- **Expo CLI** (למובייל): `pnpm add -g expo-cli`

### התקנה

1. **התקנת pnpm** (אם לא מותקן)
```bash
npm install -g pnpm
```

2. **שכפול הפרויקט**
```bash
git clone https://github.com/yourusername/connectverse.git
cd connectverse
```

3. **התקנת תלויות**
```bash
pnpm install
```

זה יתקין את כל התלויות בכל ה-workspaces (backend, web, mobile, shared).

### הגדרת Backend

1. **יצירת קובץ .env**
```bash
cd apps/backend
cp .env.example .env
```

2. **עריכת קובץ .env**
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/connectverse
JWT_SECRET=your-secret-key-here
JWT_REFRESH_SECRET=your-refresh-secret-here
CORS_ORIGIN=http://localhost:5173,http://localhost:19006
```

3. **הרצת השרת**
```bash
# מתוך תיקיית backend
pnpm dev

# או מתוך root
pnpm dev:backend
```

השרת יעלה על `http://localhost:5000`

### הגדרת Web Frontend

1. **יצירת קובץ .env**
```bash
cd apps/web
cp .env.example .env
```

2. **הרצת האפליקציה**
```bash
# מתוך תיקיית web
pnpm dev

# או מתוך root
pnpm dev:web
```

האפליקציה תיפתח על `http://localhost:5173`

### הגדרת Mobile App

1. **יצירת קובץ .env**
```bash
cd apps/mobile
cp .env.example .env
```

2. **הרצת האפליקציה**
```bash
# מתוך תיקיית mobile
pnpm start

# או מתוך root
pnpm dev:mobile
```

3. **בחירת פלטפורמה**
- לחץ `i` עבור iOS Simulator
- לחץ `a` עבור Android Emulator  
- סרוק QR code עם Expo Go על המכשיר הפיזי

### הרצת הכל ביחד

```bash
# מתוך root - מריץ Backend + Web
pnpm dev
```

## 🎨 תכונות עיקריות

### 1. אימות משתמשים
- הרשמה עם אימות email
- התחברות עם JWT tokens
- Refresh tokens
- Role-based access (client, lawyer, admin)

### 2. חיפוש עורכי דין
- חיפוש לפי טקסט חופשי
- סינון לפי תחום התמחות
- סינון לפי טווח מחירים
- סינון לפי מיקום גיאוגרפי (אופציונלי)
- מיון לפי דירוג

### 3. פרופיל עורך דין
- פרטים אישיים ומקצועיים
- תחומי התמחות
- תעריפים (שעתי / ייעוץ)
- זמינות
- אזורי שירות
- העלאת אישורים ומסמכים
- דירוגים וחוות דעת

### 4. תקשורת בזמן אמת
- צ׳אט בזמן אמת דרך Socket.IO
- אינדיקטור "מקליד..."
- סטטוס "נקרא"
- העלאת קבצים בשיחה
- היסטוריית הודעות

### 5. ניהול שיחות
- רשימת שיחות פעילות
- חיפוש בשיחות
- פתיחת שיחה חדשה
- סגירת שיחות

## 📚 API Documentation

### Authentication

#### POST /api/auth/register
הרשמת משתמש חדש

**Request Body:**
```json
{
  "name": "שם מלא",
  "email": "user@example.com",
  "password": "password123",
  "role": "client" | "lawyer"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": { ... },
    "token": "jwt-token",
    "refreshToken": "refresh-token"
  }
}
```

#### POST /api/auth/login
התחברות משתמש

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

#### POST /api/auth/refresh
ריענון access token

**Request Body:**
```json
{
  "refreshToken": "refresh-token"
}
```

#### GET /api/auth/profile
קבלת פרטי המשתמש המחובר (דורש authentication)

**Headers:**
```
Authorization: Bearer <token>
```

### Lawyers

#### GET /api/lawyers
חיפוש עורכי דין

**Query Parameters:**
- `q` - חיפוש טקסט חופשי
- `specialty` - תחום התמחות
- `minRate` - מחיר מינימלי
- `maxRate` - מחיר מקסימלי
- `page` - מספר עמוד (default: 1)
- `limit` - תוצאות לעמוד (default: 20)

**Response:**
```json
{
  "success": true,
  "data": {
    "data": [ ... ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 50,
      "totalPages": 3
    }
  }
}
```

#### GET /api/lawyers/:id
קבלת פרטי עורך דין

#### POST /api/lawyers
יצירת פרופיל עורך דין (דורש authentication כ-lawyer)

#### PUT /api/lawyers/:id
עדכון פרופיל עורך דין (דורש authentication)

### Conversations

#### POST /api/conversations
פתיחת שיחה חדשה (דורש authentication)

**Request Body:**
```json
{
  "clientId": "user-id",
  "lawyerId": "lawyer-id",
  "initialMessage": "שלום, אני צריך סיוע..."
}
```

#### GET /api/conversations
קבלת רשימת שיחות (דורש authentication)

#### GET /api/conversations/:id/messages
קבלת הודעות בשיחה (דורש authentication)

**Query Parameters:**
- `limit` - מספר הודעות (default: 50)
- `before` - תאריך לפני (לפגינציה)

#### POST /api/conversations/:id/messages
שליחת הודעה (דורש authentication)

**Request Body:**
```json
{
  "type": "text" | "file",
  "content": "תוכן ההודעה"
}
```

### Files

#### POST /api/files/upload
העלאת קובץ (דורש authentication)

**Request:** `multipart/form-data`
- `file` - הקובץ
- `conversationId` - מזהה שיחה (אופציונלי)

#### GET /api/files/:id/download
הורדת קובץ (דורש authentication)

### WebSocket Events

#### Client → Server
- `join` - הצטרפות לחדר שיחה
  ```js
  socket.emit('join', { conversationId: 'id' });
  ```

- `typing` - אינדיקטור הקלדה
  ```js
  socket.emit('typing', { conversationId: 'id', isTyping: true });
  ```

- `message:read` - סימון הודעה כנקראה
  ```js
  socket.emit('message:read', { messageId: 'id' });
  ```

#### Server → Client
- `message:new` - הודעה חדשה
  ```js
  socket.on('message:new', (data) => { ... });
  ```

- `message:read` - הודעה נקראה
  ```js
  socket.on('message:read', (data) => { ... });
  ```

- `typing` - משתמש מקליד
  ```js
  socket.on('typing', (data) => { ... });
  ```

## 🔐 אבטחה

המערכת כוללת:
- ✅ JWT Authentication עם Refresh Tokens
- ✅ Password hashing עם bcrypt
- ✅ HTTPS (בפרודקשן)
- ✅ Rate limiting
- ✅ CORS configuration
- ✅ Input validation (Zod schemas)
- ✅ File type validation
- ✅ Role-based access control

## 🚢 פרסום (Deployment)

### Backend (Render / Railway / Heroku)

1. צור MongoDB Atlas database
2. הגדר משתני סביבה:
```env
NODE_ENV=production
MONGODB_URI=<mongodb-atlas-uri>
JWT_SECRET=<strong-secret>
JWT_REFRESH_SECRET=<strong-secret>
```

3. Deploy:
```bash
npm run build
npm start
```

### Web (Vercel / Netlify)

```bash
cd apps/web
npm run build
# העלה את תיקיית dist/
```

הגדר משתני סביבה:
```
VITE_API_URL=https://your-api.com/api
VITE_WS_URL=https://your-api.com
```

### Mobile (Expo)

```bash
cd apps/mobile

# Build for Android
expo build:android

# Build for iOS
expo build:ios

# Or use EAS Build
eas build --platform all
```

## 📝 Scripts

### Root
```bash
pnpm dev              # הרץ backend + web
pnpm dev:backend      # הרץ רק backend
pnpm dev:web          # הרץ רק web
pnpm dev:mobile       # הרץ mobile app
pnpm build            # בנה את כל הפרויקטים
pnpm lint             # הרץ linter על כל הקוד
pnpm format           # פרמט קוד עם Prettier
pnpm typecheck        # בדוק טיפוסים ב-TypeScript
pnpm clean            # נקה node_modules וקבצי build
```

### Backend
```bash
pnpm dev              # הרצה עם hot reload
pnpm build            # בנייה לפרודקשן
pnpm start            # הרצה מקובץ מבונה
pnpm typecheck        # בדיקת טיפוסים
```

### Web
```bash
pnpm dev              # dev server
pnpm build            # בנייה לפרודקשן
pnpm preview          # preview production build
pnpm typecheck        # בדיקת טיפוסים
```

### Mobile
```bash
pnpm start            # הרץ Expo dev server
pnpm android          # הרץ על אמולטור Android
pnpm ios              # הרץ על iOS simulator
pnpm typecheck        # בדיקת טיפוסים
```

## 🧪 Testing

```bash
# הוסף בעתיד
pnpm test                 # הרץ כל הטסטים
pnpm test:backend         # טסטים ל-backend
pnpm test:web             # טסטים ל-web
pnpm test:mobile          # טסטים ל-mobile
```

## 🤝 תרומה

נשמח לקבל תרומות! בבקשה:

1. Fork the repository
2. צור branch חדש (`git checkout -b feature/amazing-feature`)
3. Commit השינויים (`git commit -m 'Add amazing feature'`)
4. Push ל-branch (`git push origin feature/amazing-feature`)
5. פתח Pull Request

## 📄 רישיון

MIT License - ראה קובץ [LICENSE](LICENSE) לפרטים נוספים.

## 👥 צוות הפיתוח

- **Backend** - Node.js + TypeScript + MongoDB
- **Web Frontend** - React + Vite + Tailwind
- **Mobile** - React Native + Expo

## 📞 יצירת קשר

לשאלות ותמיכה: support@connectverse.com

---

**Built with ❤️ in Israel**

