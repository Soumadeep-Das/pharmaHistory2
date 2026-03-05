# 🚀 PharmaHistory - Final Setup Steps

## ✅ Completed
- Backend code generated
- Mobile code generated  
- Dependencies installed
- Environment files created

## 📋 Remaining Steps

### 1. Setup Database (5 minutes)

**Option A - Using pgAdmin (Easiest):**
1. Open pgAdmin
2. Right-click "Databases" → Create → Database → Name: `pharmahistory`
3. Right-click `pharmahistory` → Query Tool
4. File → Open → Select `backend\schema.sql`
5. Click Execute (▶️ button)

**Option B - Using SQL Shell:**
1. Open "SQL Shell (psql)" from Start Menu
2. Press Enter 4 times, then enter postgres password
3. Run:
```sql
CREATE DATABASE pharmahistory;
\c pharmahistory
\i 'C:/Users/souma/Code/pharmaHistory/backend/schema.sql'
```

### 2. Create Test User
```bash
cd backend
npm run create-test-user
```
Output: Phone: +1234567890, Password: testpass123

### 3. Configure Mobile IP
Find your IP:
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.0.104)

Edit `mobile\.env`:
```
API_BASE_URL=http://YOUR_IP:3000/api
```

### 4. Start Backend (Terminal 1)
```bash
start-backend.bat
```
Should see: "Server running on port 3000"

### 5. Start Mobile (Terminal 2)
```bash
start-mobile.bat
```
Scan QR code with Expo Go app on your phone

### 6. Login
- Phone: +1234567890
- Password: testpass123

## 🔧 Optional Configuration

**For S3 Image Uploads:**
Edit `backend\.env`:
```
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
AWS_S3_BUCKET=your-bucket
```

**For LLM Text Structuring:**
Edit `backend\.env`:
```
LLM_API_KEY=your-openai-key
```

## ❓ Troubleshooting

**"Cannot connect to backend"**
- Check mobile/.env has correct IP
- Ensure backend is running
- Phone and PC on same WiFi

**"Database connection error"**
- Check PostgreSQL is running
- Verify DATABASE_URL password in backend/.env

**"Module not found"**
```bash
cd backend && npm install
cd mobile && npm install
```
