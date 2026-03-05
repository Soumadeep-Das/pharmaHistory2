# PharmaHistory - Medical Prescription Scanner

Cross-platform mobile healthcare application for scanning and managing medical prescriptions.

## Architecture

### Mobile App (React Native/Expo)
- TypeScript
- React Navigation
- Expo Camera + OCR
- Axios API client
- SecureStore for JWT

### Backend (Node.js/Express)
- TypeScript
- PostgreSQL with raw SQL
- JWT authentication
- AWS S3 for images
- LLM integration for text structuring

## Setup

### Backend

1. Install dependencies:
```bash
cd backend
npm install
```

2. Configure environment:
```bash
cp .env.example .env
# Edit .env with your credentials
```

3. Setup database:
```bash
psql -U postgres -d pharmahistory -f schema.sql
```

4. Run server:
```bash
npm run dev
```

### Mobile

1. Install dependencies:
```bash
cd mobile
npm install
```

2. Configure environment:
```bash
cp .env.example .env
# Set API_BASE_URL
```

3. Run app:
```bash
npm start
npx expo start --clear --tunnel
```

## Database Schema

- **users**: id, phone, email, password, created_at
- **prescriptions**: id, user_id, doctor_name, visit_date, diagnosis, raw_text, image_url, created_at
- **medicines**: id, prescription_id, medicine_name, dosage, duration

## API Endpoints

### Auth
- POST /api/auth/login

### Prescriptions
- POST /api/prescriptions/structure (LLM text structuring)
- POST /api/prescriptions (save with image)
- GET /api/prescriptions (user timeline)

## Future Extensions

- Doctor portal
- Pharmacy integration
- Admin dashboard
- Prescription sharing
