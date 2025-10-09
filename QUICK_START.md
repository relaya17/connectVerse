# ConnectVerse - Quick Start Guide 🚀

התחל לעבוד עם ConnectVerse תוך 5 דקות!

## דרישות מקדימות

- ✅ Node.js >= 18.0.0
- ✅ pnpm >= 8.0.0
- ✅ MongoDB (מקומי או Atlas)

## התקנה מהירה

### 1. התקנת pnpm והתקנה

```bash
# התקנת pnpm (אם לא מותקן)
npm install -g pnpm

# שכפול הפרויקט
git clone https://github.com/yourusername/connectverse.git
cd connectverse

# התקנת כל התלויות
pnpm install
```

זה יתקין את כל התלויות ב-3 האפליקציות + shared package.

### 2. הגדרת MongoDB

**אופציה א': MongoDB מקומי**
```bash
# הורד והתקן MongoDB
# הפעל: mongod

# המערכת תתחבר אוטומטית ל-mongodb://localhost:27017/connectverse
```

**אופציה ב': MongoDB Atlas (בחינם)**
1. הירשם ב-[MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. צור Cluster חדש (חינם)
3. קבל את ה-connection string
4. שמור ב-`apps/backend/.env`

### 3. הגדרת Backend

```bash
cd apps/backend
cp .env.example .env
```

ערוך את `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/connectverse
JWT_SECRET=my-super-secret-key-123
JWT_REFRESH_SECRET=my-refresh-secret-key-456
```

### 4. הגדרת Web

```bash
cd apps/web
cp .env.example .env
```

הקובץ המוכן כבר טוב ל-development!

### 5. הרצה

**אופציה א': הכל ביחד**
```bash
# מתוך root
pnpm dev
```

זה יפעיל:
- ✅ Backend על http://localhost:5000
- ✅ Web על http://localhost:5173

**אופציה ב': נפרד**

טרמינל 1 - Backend:
```bash
pnpm dev:backend
```

טרמינל 2 - Web:
```bash
pnpm dev:web
```

טרמינל 3 - Mobile (אופציונלי):
```bash
pnpm dev:mobile
```

## בדיקה מהירה

### 1. פתח דפדפן

נווט ל-http://localhost:5173

אתה אמור לראות את דף הבית של ConnectVerse!

### 2. הירשם

1. לחץ על "הרשמה"
2. מלא פרטים (ניתן להשתמש באימייל פיקטיבי)
3. בחר "לקוח" או "עורך דין"
4. שלח

### 3. בדוק את ה-API

```bash
# בדיקת health
curl http://localhost:5000/health

# הרשמה דרך API
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "role": "client"
  }'
```

## תיעוד נוסף

- **README.md** - תיעוד מלא ומפורט
- **API.md** - תיעוד API מלא
- **ARCHITECTURE.md** - ארכיטקטורת המערכת
- **CONTRIBUTING.md** - מדריך תרומה

## פתרון בעיות נפוצות

### "Cannot connect to MongoDB"

**פתרון:**
```bash
# ודא ש-MongoDB רץ
mongod

# או שנה את ה-connection string ב-.env
MONGODB_URI=mongodb://localhost:27017/connectverse
```

### "Port 5000 already in use"

**פתרון:**
```bash
# שנה את הפורט ב-apps/backend/.env
PORT=5001

# ועדכן ב-apps/web/.env
VITE_API_URL=http://localhost:5001/api
```

### "Module not found"

**פתרון:**
```bash
# נקה והתקן מחדש
pnpm clean
pnpm install
```

### Web App לא נטען

**פתרון:**
```bash
# נקה cache של Vite
cd apps/web
rm -rf node_modules/.vite
pnpm dev
```

## Mobile App (אופציונלי)

### התקנת Expo CLI

```bash
pnpm add -g expo-cli
```

### הרצה

```bash
cd apps/mobile
pnpm start

# או מתוך root
pnpm dev:mobile
```

### בחירת פלטפורמה

בטרמינל, לחץ:
- `i` - iOS Simulator (macOS בלבד)
- `a` - Android Emulator
- סרוק QR - Expo Go על מכשיר פיזי

### שינוי API URL למובייל

ב-`apps/mobile/.env`:
```env
# אם רץ על מכשיר פיזי, השתמש ב-IP של המחשב
API_URL=http://192.168.1.100:5000/api
WS_URL=http://192.168.1.100:5000
```

## טיפים למפתחים

### שימוש ב-Postman

1. ייבא את ה-collection מ-`postman/` (אם קיים)
2. או צור collection חדש עם ה-endpoints מ-API.md

### MongoDB Compass

1. הורד [MongoDB Compass](https://www.mongodb.com/products/compass)
2. התחבר ל-`mongodb://localhost:27017`
3. צפה ב-database `connectverse`

### React DevTools

התקן:
- [React Developer Tools](https://react.dev/learn/react-developer-tools)
- [Redux DevTools](https://github.com/reduxjs/redux-devtools)

### VS Code Extensions מומלצות

- ESLint
- Prettier
- TypeScript and JavaScript Language Features
- Tailwind CSS IntelliSense
- MongoDB for VS Code

## מוכן!

עכשיו אתה יכול:
- ✅ להירשם כלקוח או עורך דין
- ✅ לחפש עורכי דין
- ✅ לפתוח שיחות
- ✅ לשלוח הודעות בזמן אמת
- ✅ להעלות קבצים

**יש בעיות?** פתח issue ב-GitHub או שלח מייל ל-support@connectverse.com

**Happy Coding! 🎉**

