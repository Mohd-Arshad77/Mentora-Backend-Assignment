# Mentora Platform — Backend API

A production-style **Node.js** backend for a mentorship platform where **parents**, **students**, and **mentors** interact. Parents register and manage their students, mentors create lessons, parents book students into lessons, and sessions are tracked under each lesson. Includes an AI-powered text summarization endpoint.

---

## Tech Stack

| Layer           | Technology                     |
| --------------- | ------------------------------ |
| Runtime         | Node.js                        |
| Framework       | Express.js                     |
| Database        | MongoDB + Mongoose             |
| Authentication  | JSON Web Tokens (JWT)          |
| Password Hash   | bcryptjs                       |
| Rate Limiting   | express-rate-limit             |
| LLM Integration | Google Gemini API (2.0 Flash)   |
| Dev Tools       | nodemon, dotenv                |

---

## Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd backend

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env
# Fill in your environment variables in .env

# 4. Start development server
npm run dev
```

The server starts at `http://localhost:5000` by default.

---

## Environment Variables

Create a `.env` file in the project root with the following keys:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/mentora
JWT_SECRET=your_jwt_secret_here
GEMINI_API_KEY=your_gemini_api_key_here
```

---

## API Endpoints

### Auth

| Method | Endpoint       | Description               | Auth |
| ------ | -------------- | ------------------------- | ---- |
| POST   | `/auth/signup`  | Register (parent/mentor)  | No   |
| POST   | `/auth/login`   | Login, returns JWT        | No   |
| GET    | `/auth/me`      | Get current user profile  | Yes  |

### Students (Parent Only)

| Method | Endpoint     | Description                        | Auth |
| ------ | ------------ | ---------------------------------- | ---- |
| POST   | `/students`  | Create a student                   | Yes  |
| GET    | `/students`  | List parent's students             | Yes  |

### Lessons

| Method | Endpoint              | Description                  | Auth | Role   |
| ------ | --------------------- | ---------------------------- | ---- | ------ |
| POST   | `/lessons`            | Create a lesson              | Yes  | Mentor |
| GET    | `/lessons`            | List all lessons             | Yes  | Any    |
| GET    | `/lessons/:id/sessions` | Get sessions for a lesson  | Yes  | Any    |

### Bookings (Parent Only)

| Method | Endpoint     | Description                      | Auth |
| ------ | ------------ | -------------------------------- | ---- |
| POST   | `/bookings`  | Book a student into a lesson     | Yes  |

### Sessions

| Method | Endpoint     | Description                | Auth |
| ------ | ------------ | -------------------------- | ---- |
| POST   | `/sessions`  | Create a session           | Yes  |

### LLM Summarization (Rate-Limited)

| Method | Endpoint          | Description             | Auth |
| ------ | ----------------- | ----------------------- | ---- |
| POST   | `/llm/summarize`  | Summarize text via Gemini  | Yes  |

---

## Example: LLM Summarization

```bash
curl -X POST http://localhost:5000/llm/summarize \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -d '{
    "text": "Artificial intelligence has been transforming industries across the globe. From healthcare diagnostics to autonomous vehicles, AI systems are being deployed at an unprecedented scale. Machine learning models can now process vast amounts of data to identify patterns that would be impossible for humans to detect manually."
  }'
```

**Response:**

```json
{
  "summary": "• AI is transforming multiple global industries.\n• Applications range from healthcare diagnostics to autonomous vehicles.\n• Machine learning models process vast datasets to identify hidden patterns.",
  "model": "gemini-2.0-flash"
}
```

---

## Project Structure

```
backend/
│
├── src/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   │
│   ├── controllers/
│   │   ├── authController.js     # Signup, login, getMe
│   │   ├── studentController.js  # CRUD for students
│   │   ├── lessonController.js   # Create lessons
│   │   ├── bookingController.js  # Book student → lesson
│   │   ├── sessionController.js  # Create / list sessions
│   │   └── llmController.js      # Gemini summarization
│   │
│   ├── models/
│   │   ├── User.js               # Parent / Mentor
│   │   ├── Student.js            # Linked to parent
│   │   ├── Lesson.js             # Linked to mentor
│   │   ├── Booking.js            # Student ↔ Lesson
│   │   └── Session.js            # Lesson session logs
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── lessonRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── sessionRoutes.js
│   │   └── llmRoutes.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT verification
│   │   └── roleMiddleware.js     # Role-based access
│   │
│   ├── utils/
│   │   └── rateLimiter.js        # 10 req/min for LLM
│   │
│   └── app.js                    # Express app setup
│
├── server.js                     # Entry point
├── package.json
├── .env.example
└── README.md
```

---

## Roles & Permissions

| Role    | Can Register | Can Create Students | Can Create Lessons | Can Book | Can Create Sessions |
| ------- | ------------ | ------------------- | ------------------ | -------- | ------------------- |
| Parent  | ✅           | ✅                  | ❌                 | ✅       | ✅                  |
| Mentor  | ✅           | ❌                  | ✅                 | ❌       | ✅                  |
| Student | ❌ (created by parent) | ❌         | ❌                 | ❌       | ❌                  |

---

## License

ISC
