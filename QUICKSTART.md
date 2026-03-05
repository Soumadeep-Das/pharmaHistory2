# Quick Start - PharmaHistory

## 1️⃣ Setup Database (One-time)
```bash
cd backend
setup-db.bat
```

## 2️⃣ Create Test User (One-time)
```bash
cd backend
npm install
npm run create-test-user
```
Login: `+1234567890` / `testpass123`

## 3️⃣ Configure Mobile IP
Edit `mobile/.env`:
```
API_BASE_URL=http://YOUR_IP:3000/api
```
Find your IP: `ipconfig` (look for IPv4)

## 4️⃣ Start Backend
```bash
start-backend.bat
```

## 5️⃣ Start Mobile (New Terminal)
```bash
start-mobile.bat
```

## 6️⃣ Run on Phone
- Install Expo Go app
- Scan QR code
- Login with test credentials

---

**Note:** Backend and mobile must run simultaneously in separate terminals.

**AWS/OpenAI Setup:** Edit `backend/.env` with your API keys for S3 uploads and LLM text structuring.
