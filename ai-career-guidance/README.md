# AI Career Guidance Web Application

An intelligent career recommendation system that analyzes user interests and skills to suggest personalized career paths.

## 🚀 Features

- **User Authentication**: Secure signup/login with JWT tokens
- **Interest Assessment**: 10-question test to evaluate career interests
- **Skill Evaluation**: 10-question test to assess current skill levels
- **AI-Powered Recommendations**: Intelligent algorithm matching users to 5 career paths
- **Personalized Action Plans**: Step-by-step guidance for career development
- **Responsive Design**: Modern, mobile-friendly interface

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite + React Router
- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing

## 📁 Project Structure

```
ai-career-guidance/
├── backend/
│   ├── controllers/     # Business logic
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API endpoints
│   ├── utils/          # Helper functions & algorithms
│   ├── .env           # Environment variables
│   └── server.js      # Main server file
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/     # Page components
│   │   ├── data/      # Test questions
│   │   ├── api.js     # API client functions
│   │   └── App.jsx    # Main app component
│   └── package.json
└── README.md
```

## 🏃‍♂️ How to Run

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (running locally or cloud instance)

### Installation

1. **Clone and navigate to project:**
   ```bash
   cd ai-career-guidance
   ```

2. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Start MongoDB:**
   ```bash
   # In a separate terminal
   mongod --dbpath "C:\data\db"
   ```

5. **Start the backend:**
   ```bash
   # In backend folder
   npm start
   ```

6. **Start the frontend:**
   ```bash
   # In frontend folder
   npm run dev
   ```

### Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

## 🎯 Career Recommendations

The AI algorithm analyzes responses and recommends from:

1. **Software Developer** - Build applications and solve complex problems
2. **UI/UX Designer** - Create beautiful digital experiences
3. **Cybersecurity Specialist** - Protect systems from digital threats
4. **Digital Marketing Specialist** - Grow brands and engage audiences
5. **Data Analyst** - Extract insights from data

Each recommendation includes:
- Career description
- Required skills
- 5-step action plan
- Compatibility score

## 🔐 API Endpoints

```
POST /api/auth/signup     # User registration
POST /api/auth/login      # User authentication
POST /api/test/interest   # Submit interest assessment
POST /api/test/skill      # Submit skill assessment
GET  /api/result          # Get career recommendation
```

## 🔧 Environment Variables

Create a `.env` file in the backend folder:

```env
MONGO_URI=mongodb://127.0.0.1:27017/ai-career
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

## 📱 User Flow

1. **Register/Login** → Create account or sign in
2. **Dashboard** → Welcome page with navigation
3. **Interest Test** → Answer 10 questions (1-5 scale)
4. **Skill Test** → Answer 10 questions (1-5 scale)
5. **Career Suggestion** → View AI-powered recommendation
6. **Results Page** → Detailed scores and action plan

## 🛡️ Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes middleware
- Input validation
- CORS enabled

## 🎨 UI/UX Features

- Clean, modern design
- Responsive layout
- Form validation
- Loading states
- Error handling
- Progress tracking
- Intuitive navigation

---

**Built with ❤️ for career guidance and professional development**