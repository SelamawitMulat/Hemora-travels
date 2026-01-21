# Hemora Travels - Full-Stack Travel Agency Website

A modern, full-stack travel agency website showcasing Ethiopian destinations, built with React, Node.js, and SQLite.

## 🏗️ Project Architecture

```
hemora-travels/
├── frontend/          # React SPA (Vite)
│   ├── src/
│   │   ├── components/   # Reusable UI components (Navbar, Footer)
│   │   ├── pages/        # Page components (Home, Destinations, Booking, Contact, About)
│   │   ├── styles/       # CSS files
│   │   └── App.jsx       # Main app with routing
│   └── public/
│       └── Assets/       # Images, videos, etc.
│
├── backend/           # Node.js server (native http)
│   ├── src/
│   │   ├── config/      # Database configuration
│   │   ├── models/      # Data models (Contact, Booking)
│   │   ├── routes/      # API route handlers
│   │   └── app.js       # Server entry point
│   └── database/       # SQLite database files (auto-created)
│
└── Assets/            # Original static assets (for reference)
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd hemora-travels
   ```

2. **Install Frontend Dependencies:**
   ```bash
   cd frontend
   npm install
   ```

3. **Install Backend Dependencies:**
   ```bash
   cd ../backend
   npm install
   ```

4. **Create Admin User (Optional):**
   ```bash
   cd backend
   npm run create-admin
   ```
   This creates an admin account:
   - Email: `admin@hemoratravels.com`
   - Password: `admin123`
   ⚠️ **Change this password after first login!**

### Running the Application

#### Option 1: Run Both Servers (Recommended)

**Terminal 1 - Backend Server:**
```bash
cd backend
npm start
```
Backend will run on `http://localhost:3001`

**Terminal 2 - Frontend Development Server:**
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5173` (or another port if 5173 is taken)

#### Option 2: Run Individually

You can run the frontend and backend separately in different terminals.

### Access the Application

- **Frontend:** Open `http://localhost:5173` in your browser
- **Backend API:** `http://localhost:3001/api`

## 📁 Project Structure Details

### Frontend (React + Vite)

- **Components:**
  - `Navbar.jsx` - Navigation bar with mobile hamburger menu
  - `Footer.jsx` - Footer with social links

- **Pages:**
  - `Home.jsx` - Landing page with hero, destinations, testimonials
  - `Destinations.jsx` - Destination categories and video
  - `Booking.jsx` - Booking form with validation
  - `Contact.jsx` - Contact form with Google Maps
  - `About.jsx` - About page with team, values, achievements

- **Styling:**
  - CSS files in `src/styles/` maintain the original design
  - Responsive design for mobile and desktop

### Backend (Node.js - Native HTTP)

- **API Endpoints:**

  **Authentication:**
  - `POST /api/auth/register` - Register a new user
  - `POST /api/auth/login` - Login user (returns JWT token)
  - `POST /api/auth/verify` - Verify JWT token

  **Contacts:**
  - `GET /api/contacts` - Get all contact submissions (admin)
  - `POST /api/contacts` - Submit a contact form
  - `DELETE /api/contacts/:id` - Delete a contact (admin)

  **Bookings:**
  - `GET /api/bookings` - Get all bookings (admin)
  - `GET /api/bookings/my` - Get user's own bookings (authenticated)
  - `POST /api/bookings` - Submit a booking (optionally authenticated)
  - `PUT /api/bookings/:id/status` - Update booking status (admin)
  - `DELETE /api/bookings/:id` - Delete a booking (admin)

- **Database:**
  - SQLite database stored in `backend/database/data.sqlite`
  - Auto-created on first server start
  - Tables: `users`, `contacts`, `bookings`

## 🛠️ Technologies Used

### Frontend
- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **Font Awesome** - Icons
- **Google Fonts (Raleway)** - Typography

### Backend
- **Node.js** - Runtime
- **Native HTTP Module** - Server (no Express)
- **better-sqlite3** - SQLite database driver
- **CORS** - Handled manually in route handlers

## 📝 Features

✅ **Interactive UI:**
- Mobile-responsive navigation with hamburger menu
- Form validation with user feedback
- Smooth page transitions (SPA)

✅ **Authentication System:**
- User registration and login
- JWT token-based authentication
- Protected routes for authenticated users
- User dashboard to view personal bookings
- Admin dashboard for managing all bookings and contacts

✅ **Data Persistence:**
- Contact form submissions saved to database
- Booking submissions saved to database (linked to users if logged in)
- RESTful API for data management

✅ **Modern Architecture:**
- Component-based React frontend
- RESTful backend API
- SQLite database for local development
- Password hashing with bcrypt

## 🔧 Development

### Frontend Development

```bash
cd frontend
npm run dev
```

### Backend Development

```bash
cd backend
npm start
```

The backend server will automatically:
- Create the database file if it doesn't exist
- Initialize tables (contacts, bookings)
- Start listening on port 3001

## 📦 Building for Production

### Frontend Build

```bash
cd frontend
npm run build
```

Built files will be in `frontend/dist/`

### Backend

The backend is already production-ready. Just run:
```bash
cd backend
npm start
```

## 🔐 Authentication

### User Registration & Login

Users can register and login through the frontend:
- **Register:** `/register` - Create a new account
- **Login:** `/login` - Login to existing account

### User Roles

- **Customer:** Default role for registered users
  - Can view their own bookings in dashboard
  - Bookings are automatically linked to their account
  
- **Admin:** Special role for managing the system
  - Access to admin dashboard at `/admin`
  - Can view all bookings and contacts
  - Can update booking statuses
  - Can delete contacts

### Creating Admin Account

Run the admin creation script:
```bash
cd backend
npm run create-admin
```

Default admin credentials:
- Email: `admin@hemoratravels.com`
- Password: `admin123`

⚠️ **Important:** Change the admin password after first login!

## 🗄️ Database

The SQLite database is automatically created in `backend/database/data.sqlite` when you first run the server.

**Schema:**
- `users` table: id, name, email, password (hashed), role, created_at
- `contacts` table: id, name, email, message, created_at
- `bookings` table: id, user_id (nullable), full_name, email, phone, category, destination, departure_date, return_date, travelers, travel_class, payment, special_requests, status, created_at

## 🌐 API Usage Examples

### Submit Contact Form
```bash
curl -X POST http://localhost:3001/api/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","message":"Hello!"}'
```

### Submit Booking
```bash
curl -X POST http://localhost:3001/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "full-name":"Jane Doe",
    "email":"jane@example.com",
    "phone":"+251912345678",
    "category":"adventure",
    "destination":"semien-trekking",
    "departure-date":"2025-06-01",
    "travelers":2,
    "travel-class":"economy",
    "payment":"commercial-bank"
  }'
```

## 📄 License

This project is for educational/demonstration purposes.

## 👥 Authors

- Selamawit Mulat (selamawitmulat138@gmail.com)

---

**Note:** Make sure both frontend and backend servers are running for full functionality. The frontend makes API calls to `http://localhost:3001/api` for form submissions.

