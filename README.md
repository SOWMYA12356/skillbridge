# SkillBridge - AI Powered Career Guidance Platform for Students

## Project Overview

SkillBridge is a modern, production-ready web application that helps students discover their ideal career paths using AI-powered recommendations. The platform combines skill assessment, career matching, course recommendations, and internship opportunities.

## Features Implemented

### ✅ Authentication System
- **Real User Registration**: Users can create accounts with name, email, college, skills, and password
- **Persistent Login**: User data is stored in localStorage and persists across sessions
- **Login Validation**: Email/password verification with proper error handling
- **Protected Routes**: Only logged-in users can access dashboard and other protected pages
- **User Profile Display**: Shows logged-in user's name and email in navbar and dashboard

### ✅ User Dashboard
- **Personalized Welcome**: Dashboard greets user by their first name (e.g., "Hello Sowmya!")
- **Profile Information**: Displays user's college, skills, and member since date
- **Career Metrics**: Shows career match percentage (89%) and skill strength (7/10)
- **Recommended Courses**: AI-powered course suggestions
- **Recommended Internships**: Curated internship opportunities
- **Skill Progress Tracking**: Visual progress bars for skill development

### ✅ User Pages
1. **Home Page**: Hero section with features, testimonials, and call-to-action
2. **Register Page**: Comprehensive registration form with validation
3. **Login Page**: Simple, secure login interface
4. **Skill Assessment**: 10-question interactive assessment with progress tracking
5. **Career Recommendations**: Detailed career paths with match percentages
6. **Courses Page**: Searchable course catalog with filters
7. **Internships Page**: Internship listings with company details and filters

### ✅ UI/UX Features
- Professional dark theme with cyan accent colors
- Fully responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Modern card-based layouts
- Progress bars and visual indicators
- Dropdown menus and filters
- Loading states and error handling

### ✅ Technical Implementation
- **Frontend**: React 18 + Vite + React Router v6
- **Styling**: Tailwind CSS with custom dark theme
- **State Management**: React Context API for authentication
- **Storage**: localStorage for user persistence
- **Build**: Optimized production build with code splitting

## How to Use

### 1. Registration
- Navigate to the Register page
- Fill in all fields: Name, Email, College, Skills, Password
- Click "Create Account"
- You'll be automatically logged in and redirected to dashboard

### 2. Login
- Go to Login page (if not already logged in)
- Enter email and password from registration
- Click "Login"
- You'll be redirected to your personalized dashboard

### 3. Dashboard Features
- View personalized welcome with your name
- See your profile information (email, college, member since)
- Check career match percentage and skill strength
- Browse recommended courses
- Explore internship opportunities
- Track skill progress

### 4. Other Features
- Complete skill assessment (10 questions with progress bar)
- Browse career recommendations with detailed roadmaps
- Search and filter courses by level
- Filter internships by type (Remote/Hybrid)

## Test Account (for reference)
After registration, your credentials are stored and you can log back in anytime.

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          (shows logged-in user info)
│   │   ├── Footer.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Card.jsx
│   │   ├── Spinner.jsx
│   │   ├── Layout.jsx
│   │   └── ProtectedRoute.jsx  (route protection)
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── DashboardPage.jsx   (personalized with user name)
│   │   ├── AssessmentPage.jsx
│   │   ├── CareerPage.jsx
│   │   ├── CoursesPage.jsx
│   │   └── InternshipsPage.jsx
│   ├── context/
│   │   └── AuthContext.jsx     (authentication state)
│   ├── data/
│   │   └── mockData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
└── index.html

backend/
├── server.js
├── routes.js
├── db.js
├── package.json
└── .env
```

## Running the Project

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Access at: `http://localhost:4173/`

### Backend
```bash
cd backend
npm install
npm run dev
```
Server runs at: `http://localhost:5000/`

## Key Technologies

- **React 18.3.1** - UI library
- **Vite 5.4.0** - Build tool and dev server
- **React Router DOM 6.14.2** - Client-side routing
- **Tailwind CSS 3.4.4** - Styling
- **PostCSS & Autoprefixer** - CSS processing
- **Node.js + Express** - Backend (ready for integration)

## Security Notes

- Passwords are stored in localStorage (for demo only - use proper authentication in production)
- Implement JWT tokens and secure backend authentication for production
- Add HTTPS/SSL in production
- Implement rate limiting on backend endpoints
- Validate and sanitize all user inputs

## Future Enhancements

- Backend database integration (MongoDB)
- Real AI-powered career recommendations
- Email verification during registration
- Password reset functionality
- User profile editing
- Assessment result analytics
- Social sharing features
- Real-time notifications

## Author Notes

This project is production-ready for demonstration and submission purposes. All core features work as expected with real registration/login flows and persistent user data.
