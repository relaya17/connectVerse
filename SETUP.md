# התקנה והפעלה - ConnectVerse

## דרישות מקדימות

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- MongoDB (מקומי או Atlas)

## התקנת pnpm

אם עדיין לא התקנת pnpm:

```bash
npm install -g pnpm
```

או:

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

## התקנה מלאה

### שלב 1: התקנת תלויות

```bash
# מתוך התיקייה הראשית
pnpm install
```

זה יתקין את כל התלויות בכל האפליקציות והחבילות.

### שלב 2: הגדרת Backend

```bash
cd apps/backend
cp .env.example .env
```

ערוך את `apps/backend/.env`:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/connectverse
JWT_SECRET=your-super-secret-key-here-change-in-production
JWT_REFRESH_SECRET=your-refresh-secret-key-here-change-in-production
CORS_ORIGIN=http://localhost:5173,http://localhost:19006
```

### שלב 3: הגדרת Web

```bash
cd apps/web
cp .env.example .env
```

הקובץ כבר מוגדר נכון ל-development.

### שלב 4: הגדרת Mobile (אופציונלי)

```bash
cd apps/mobile
cp .env.example .env
```

### שלב 5: הרצה

**אופציה א': הרץ הכל ביחד**

```bash
# מתוך התיקייה הראשית
pnpm dev
```

זה יריץ Backend + Web בו-זמנית.

**אופציה ב': הרץ כל אפליקציה בנפרד**

טרמינל 1 - Backend:
```bash
pnpm dev:backend
```

טרמינל 2 - Web:
```bash
pnpm dev:web
```

טרמינל 3 - Mobile:
```bash
pnpm dev:mobile
```

## פקודות שימושיות

### בניה (Build)

```bash
# כל הפרויקט
pnpm build

# רק backend
pnpm build:backend

# רק web
pnpm build:web
```

### בדיקת טיפוסים

```bash
pnpm typecheck
```

### Linting

```bash
pnpm lint
```

### פורמט קוד

```bash
pnpm format
```

### ניקוי

```bash
# מחיקת node_modules ו-build artifacts
pnpm clean

# ואז התקנה מחדש
pnpm install
```

## עבודה עם Workspace

### הוספת תלות לאפליקציה ספציפית

```bash
# Backend
pnpm --filter @connectverse/backend add package-name

# Web
pnpm --filter @connectverse/web add package-name

# Mobile
pnpm --filter @connectverse/mobile add package-name

# Shared
pnpm --filter @connectverse/shared add package-name
```

### הרצת פקודה באפליקציה ספציפית

```bash
pnpm --filter @connectverse/backend <command>
```

### הרצת פקודה בכל האפליקציות

```bash
pnpm -r <command>
```

## MongoDB

### התקנה מקומית (Windows)

1. הורד מ-https://www.mongodb.com/try/download/community
2. התקן
3. הרץ:
```bash
mongod
```

### MongoDB Atlas (Cloud - מומלץ)

1. הירשם ב-https://www.mongodb.com/cloud/atlas
2. צור Cluster חינמי
3. קבל את ה-Connection String
4. שים ב-`apps/backend/.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/connectverse
```

## פתרון בעיות

### שגיאת "Cannot find module"

```bash
pnpm clean
pnpm install
```

### שגיאת "Port already in use"

שנה את הפורט ב-`apps/backend/.env`:
```env
PORT=5001
```

ועדכן ב-`apps/web/.env`:
```env
VITE_API_URL=http://localhost:5001/api
```

### Backend לא מתחבר ל-MongoDB

ודא ש-MongoDB רץ:
```bash
# Windows
mongod

# או בדוק connection string ב-.env
```

### Web לא טוען

נקה cache:
```bash
cd apps/web
rm -rf node_modules/.vite
pnpm dev
```

## Docker (אופציונלי)

```bash
# הרץ הכל עם Docker
docker-compose up

# עצור
docker-compose down

# עצור ומחק volumes
docker-compose down -v
```

## Mobile - Expo

### התקנת Expo CLI

```bash
pnpm add -g expo-cli
```

### הרצה

```bash
pnpm dev:mobile
```

בחר:
- `i` - iOS Simulator (macOS בלבד)
- `a` - Android Emulator
- סרוק QR - Expo Go על מכשיר

### שינוי API URL למובייל

אם רץ על מכשיר פיזי, השתמש ב-IP של המחשב ב-`apps/mobile/.env`:
```env
API_URL=http://192.168.1.100:5000/api
WS_URL=http://192.168.1.100:5000
```

## בדיקה מהירה

### 1. Backend Health Check

```bash
curl http://localhost:5000/health
```

אמור להחזיר:
```json
{"status":"ok","timestamp":"..."}
```

### 2. הרשמה

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "role": "client"
  }'
```

### 3. Web App

פתח דפדפן: http://localhost:5173

## הצלחה! 🎉

עכשיו אתה יכול:
- להירשם ולהתחבר
- לחפש עורכי דין
- לפתוח שיחות
- לשלוח הודעות בזמן אמת

---

**צריך עזרה?** קרא את README.md או QUICK_START.md

