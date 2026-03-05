# PharmaHistory - Setup Guide

## Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Expo CLI: `npm install -g expo-cli`
- Android Studio (for Android) or Xcode (for iOS)

## Quick Start

### 1. Configure Environment Variables

**Backend** - Edit `backend/.env`:
```
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/pharmahistory
JWT_SECRET=your-secure-secret-key
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
AWS_REGION=us-east-1
AWS_S3_BUCKET=your-bucket-name
LLM_API_KEY=your-openai-api-key
```

**Mobile** - Edit `mobile/.env`:
```
API_BASE_URL=http://YOUR_LOCAL_IP:3000/api
```
(Replace YOUR_LOCAL_IP with your computer's IP address, e.g., 192.168.1.100)

### 2. Setup Database

**Windows:**
```bash
cd backend
setup-db.bat
```

**Manual:**
```bash
psql -U postgres -c "CREATE DATABASE pharmahistory;"
psql -U postgres -d pharmahistory -f backend/schema.sql
```

### 3. Start Backend

**Windows:**
```bash
start-backend.bat
```

**Manual:**
```bash
cd backend
npm install
npm run dev
```

Server runs on http://localhost:3000

### 4. Start Mobile App

**Windows:**
```bash
start-mobile.bat
```

**Manual:**
```bash
cd mobile
npm install
npm start
```

Then:
- Press `a` for Android
- Press `i` for iOS
- Scan QR code with Expo Go app

## Testing

### Create Test User
```sql
INSERT INTO users (phone, password) 
VALUES ('+1234567890', '$2b$10$encrypted_password_here');
```

Or use bcrypt to hash password:
```javascript
const bcrypt = require('bcrypt');
const hash = await bcrypt.hash('testpass123', 10);
console.log(hash);
```

### Test Login
- Phone: +1234567890
- Password: testpass123

## OCR Setup

The app uses `react-native-vision-camera` with `vision-camera-ocr`:
- **Android**: Uses ML Kit (auto-configured)
- **iOS**: Uses Apple Vision (requires iOS 13+)

No additional setup needed - OCR runs on-device.

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Check DATABASE_URL in backend/.env
- Verify database exists: `psql -U postgres -l`

### Mobile Can't Connect to Backend
- Use your computer's local IP (not localhost)
- Ensure backend is running
- Check firewall allows port 3000
- Mobile and computer must be on same network

### Camera Permission Denied
- Android: Check AndroidManifest.xml has camera permissions
- iOS: Check Info.plist has camera usage description

## Production Deployment

### Backend
- Use environment variables for all secrets
- Enable PostgreSQL SSL
- Use production S3 bucket
- Set NODE_ENV=production

### Mobile
- Build with EAS: `eas build --platform android`
- Update API_BASE_URL to production URL
- Configure app signing
