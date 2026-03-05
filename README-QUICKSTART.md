# PharmaHistory - Quick Start

## One-Time Setup

### 1. Run Complete Setup
```bash
setup-all.bat
```

This will:
- Create PostgreSQL database
- Install all dependencies
- Create test user (+1234567890 / testpass123)

### 2. Configure Environment

**Find your IP address:**
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.0.104)

**Edit `mobile\.env`:**
```
API_BASE_URL=http://YOUR_IP:3000/api
```

**Edit `backend\.env` (optional for full features):**
- Add AWS credentials for S3 image uploads
- Add OpenAI API key for LLM text structuring

## Running the App

**Terminal 1 - Backend:**
```bash
start-backend.bat
```

**Terminal 2 - Mobile:**
```bash
start-mobile.bat
```

**On Your Phone:**
1. Install "Expo Go" app from Play Store/App Store
2. Scan QR code from terminal
3. Login: +1234567890 / testpass123

## Troubleshooting

**"Cannot connect to backend"**
- Ensure backend is running (Terminal 1)
- Check mobile/.env has correct IP address
- Phone and computer must be on same WiFi network

**"Database connection error"**
- Ensure PostgreSQL is running
- Check backend/.env DATABASE_URL has correct password

**"Module not found"**
```bash
cd backend && npm install
cd mobile && npm install
```

## Architecture

- **Mobile**: React Native + Expo + TypeScript
- **Backend**: Node.js + Express + PostgreSQL (raw SQL)
- **OCR**: On-device using ML Kit (Android) / Vision (iOS)
- **Storage**: AWS S3 for images, PostgreSQL for data
- **AI**: OpenAI for structuring OCR text into JSON

## API Endpoints

- POST /api/auth/login
- POST /api/prescriptions/structure (OCR → LLM → JSON)
- POST /api/prescriptions (save with image)
- GET /api/prescriptions (timeline)
