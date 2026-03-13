# 🏥 Healthcare Assistant — Backend API

MERN stack REST API for the Healthcare Assistant mobile-first app.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# → Fill in your MONGO_URI, JWT_SECRET, GEMINI_API_KEY, GOOGLE_MAPS_API_KEY

# 3. Start dev server
npm run dev

# 4. Start production server
npm start
```

---

## 📁 Folder Structure

```
backend/
├── controllers/        # Business logic
│   ├── authController.js
│   ├── chatbotController.js
│   ├── emergencyController.js
│   ├── healthController.js
│   ├── reminderController.js
│   ├── remedyController.js
│   └── symptomController.js
├── models/             # Mongoose schemas
│   ├── FirstAid.js
│   ├── HealthData.js
│   ├── MedicineReminder.js
│   ├── Remedy.js
│   ├── Symptom.js
│   └── User.js
├── routes/             # Express routers
│   ├── authRoutes.js
│   ├── chatbotRoutes.js
│   ├── emergencyRoutes.js
│   ├── healthRoutes.js
│   ├── reminderRoutes.js
│   ├── remedyRoutes.js
│   └── symptomRoutes.js
├── middleware/
│   ├── authMiddleware.js   # JWT verification
│   └── errorHandler.js    # Global error handling
├── config/
│   └── db.js              # MongoDB Atlas connection
├── utils/
│   └── aiService.js       # Gemini / OpenAI integration
├── server.js
├── package.json
└── .env.example
```

---

## 🔐 Authentication

All protected routes require:
```
Authorization: Bearer <JWT_TOKEN>
```

---

## 📡 API Reference

### Auth  `/api/auth`

| Method | Endpoint       | Auth | Description          |
|--------|---------------|------|----------------------|
| POST   | `/signup`      | ❌   | Register new user    |
| POST   | `/login`       | ❌   | Login, get JWT token |
| GET    | `/me`          | ✅   | Get current user     |
| PUT    | `/update`      | ✅   | Update profile       |

**Signup body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "secret123",
  "bloodGroup": "O+",
  "allergies": ["penicillin"],
  "emergencyContacts": [{ "name": "John", "phone": "+91-9876543210" }]
}
```

---

### Health Tracking  `/api/health`

| Method | Endpoint     | Auth | Description                |
|--------|-------------|------|----------------------------|
| POST   | `/log`       | ✅   | Log health data            |
| GET    | `/history`   | ✅   | Paginated history          |
| GET    | `/latest`    | ✅   | Most recent entry          |
| GET    | `/summary`   | ✅   | 30-day aggregated stats    |
| PUT    | `/:id`       | ✅   | Update a health entry      |
| DELETE | `/:id`       | ✅   | Delete a health entry      |

**Log body:**
```json
{
  "weight": 70.5,
  "steps": 8000,
  "calories": 2100,
  "sleep": 7.5,
  "heartRate": 72,
  "bp": "120/80",
  "glucose": 95
}
```

---

### Symptom Checker  `/api/symptoms`

| Method | Endpoint  | Auth | Description              |
|--------|----------|------|--------------------------|
| GET    | `/`       | ❌   | List all symptom names   |
| POST   | `/check`  | ✅   | Check symptoms           |
| POST   | `/`       | ✅   | Add symptom (seed DB)    |

**Check body:**
```json
{ "symptoms": ["headache", "fever", "fatigue"] }
```

**Response:**
```json
{
  "possibleConditions": ["Flu", "COVID-19"],
  "recommendedFirstAid": ["Rest", "Stay hydrated"],
  "homeRemedies": ["Ginger tea", "Honey and lemon"]
}
```

---

### Remedy Finder  `/api/remedies`

| Method | Endpoint           | Auth | Description              |
|--------|-------------------|------|--------------------------|
| POST   | `/find`            | ✅   | Find remedies by ingredient |
| POST   | `/`                | ✅   | Add remedy (seed DB)     |
| GET    | `/firstaid/:injury`| ❌   | First aid guide          |
| POST   | `/firstaid`        | ✅   | Add first aid (seed DB)  |

**Find body:**
```json
{ "ingredients": ["ginger", "honey", "lemon"] }
```

**First Aid examples:** `/api/remedies/firstaid/burn`, `/firstaid/cut`, `/firstaid/sprain`, `/firstaid/fever`

---

### Emergency Services  `/api/emergency`

All require `?lat=xx.xx&lng=yy.yy` query params (and JWT).

| Method | Endpoint     | Description              |
|--------|-------------|--------------------------|
| GET    | `/hospitals` | Nearby hospitals         |
| GET    | `/police`    | Nearby police stations   |
| GET    | `/ambulance` | Nearby ambulance services|
| GET    | `/pharmacy`  | Nearby pharmacies        |

Optional: `&radius=5000` (metres, default 5000)

---

### Medicine Reminders  `/api/reminders`

| Method | Endpoint          | Auth | Description            |
|--------|------------------|------|------------------------|
| POST   | `/add`            | ✅   | Add reminder           |
| GET    | `/`               | ✅   | Get my reminders       |
| GET    | `/:userId`        | ✅   | Get reminders by user  |
| PUT    | `/:id`            | ✅   | Update reminder        |
| PATCH  | `/:id/toggle`     | ✅   | Toggle active state    |
| DELETE | `/:id`            | ✅   | Delete reminder        |

**Add body:**
```json
{
  "medicineName": "Metformin",
  "dosage": "500mg",
  "time": "08:00",
  "frequency": "twice-daily",
  "startDate": "2024-01-01",
  "notes": "Take with food"
}
```

---

### AI Chatbot  `/api/chatbot`

| Method | Endpoint            | Auth | Description              |
|--------|--------------------|----|--------------------------|
| POST   | `/`                 | ✅  | Chat with health AI      |
| POST   | `/injury-detection` | ✅  | Image-based injury scan  |

**Chat body:**
```json
{ "message": "What can I take for a mild headache?" }
```

**Injury Detection:** `multipart/form-data` with field `image` (JPEG/PNG, max 5MB)

---

## 🌿 Environment Variables

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
GOOGLE_MAPS_API_KEY=...
GEMINI_API_KEY=...          # Primary AI (default)
OPENAI_API_KEY=...          # Alternative AI
AI_PROVIDER=gemini          # "gemini" or "openai"
CLIENT_ORIGIN=http://localhost:3000
```

---

## ⚠️ Medical Disclaimer

This API provides health information for general guidance only. It is **not** a substitute for professional medical advice, diagnosis, or treatment. Always direct users to consult a qualified healthcare professional.
