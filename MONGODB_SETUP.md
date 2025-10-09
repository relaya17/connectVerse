# התקנת MongoDB עבור ConnectVerse

## דרך 1: התקנה מקומית (מומלץ לפיתוח)

### Windows

1. **פתח PowerShell כמנהל מערכת** (Run as Administrator)

2. **התקן MongoDB דרך Chocolatey:**
   ```powershell
   choco install mongodb -y
   ```

3. **או הורד ידנית:**
   - לך ל-https://www.mongodb.com/try/download/community
   - בחר **Windows** ו-**MSI**
   - הורד והתקן את הקובץ

4. **הפעל את MongoDB:**
   ```powershell
   # צור תיקיית data אם לא קיימת
   mkdir C:\data\db
   
   # הפעל MongoDB
   mongod
   ```

5. **הרץ את הפרוייקט:**
   ```powershell
   # במסוף נפרד
   pnpm dev
   ```

---

## דרך 2: MongoDB Atlas (ענן - בחינם)

1. **צור חשבון חינמי:**
   - לך ל-https://www.mongodb.com/cloud/atlas/register
   - צור חשבון חדש

2. **צור Cluster חדש:**
   - בחר בתוכנית החינמית (M0)
   - בחר אזור קרוב אליך

3. **קבל את ה-Connection String:**
   - לחץ על "Connect" בדף ה-Cluster
   - בחר "Connect your application"
   - העתק את ה-Connection String

4. **עדכן את קובץ `.env` בתיקיית `apps/backend`:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/connectverse?retryWrites=true&w=majority
   ```
   **החלף את `username` ו-`password` בפרטים שלך!**

5. **הרץ את הפרוייקט:**
   ```powershell
   pnpm dev
   ```

---

## בדיקה

אחרי ההתקנה, בדוק ש-MongoDB עובד:

```powershell
# MongoDB מקומי
mongosh

# אם עובד, תראה:
# Current Mongosh Log ID: ...
# Connecting to: mongodb://127.0.0.1:27017/...
```

---

## פתרון בעיות

### "mongod לא מוכר כפקודה"
- וודא ש-MongoDB נמצא ב-PATH
- או הפעל מהנתיב המלא: `"C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe"`

### "Access is denied" בעת התקנה
- הרץ PowerShell כמנהל מערכת (Run as Administrator)

### Backend לא מתחיל
- וודא ש-MongoDB רץ (רץ `mongod` בטרמינל)
- בדוק את קובץ `.env` שה-`MONGODB_URI` נכון

---

## פורטים

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:6000
- **MongoDB:** mongodb://localhost:27017

---

**עכשיו הפרוייקט אמור לרוץ בהצלחה! 🚀**

