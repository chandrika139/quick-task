# QuickTask – Personal Task Management System

A full-stack MERN application for managing personal tasks with JWT authentication,
priority levels, search/filtering, and a responsive Tailwind UI.

## Tech Stack
- **Frontend:** React (Vite), React Router, Axios, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT (JSON Web Tokens), bcryptjs for password hashing

## Features
- User registration & login (JWT-based auth)
- Add / edit / delete tasks
- Mark tasks complete/incomplete
- Priority levels: High, Medium, Low
- Search tasks by title
- Filter tasks by status and priority
- Responsive UI (mobile-friendly)
- Protected routes — each user only sees their own tasks

## Project Structure
```
quicktask/
├── backend/
│   ├── config/db.js            # MongoDB connection
│   ├── models/                 # User.js, Task.js (Mongoose schemas)
│   ├── controllers/            # authController.js, taskController.js
│   ├── routes/                 # authRoutes.js, taskRoutes.js
│   ├── middleware/              # authMiddleware.js (JWT), errorMiddleware.js
│   ├── server.js                # Express app entry point
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/                 # axios.js, auth.js, tasks.js
    │   ├── context/AuthContext.jsx
    │   ├── components/          # Navbar, TaskItem, TaskForm, PriorityBadge, ProtectedRoute
    │   ├── pages/                # Login.jsx, Register.jsx, Dashboard.jsx
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── tailwind.config.js
    ├── .env.example
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB running locally, or a MongoDB Atlas connection string

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env: set MONGO_URI and a strong JWT_SECRET
npm run dev
```
The API will run at `http://localhost:5000`.

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env if your backend runs on a different URL
npm run dev
```
The app will run at `http://localhost:5173`.

### 3. Using the App
1. Open `http://localhost:5173` in your browser.
2. Sign up for a new account.
3. Log in and start adding tasks — set priority, due date, description.
4. Use the search box and filters to narrow down your task list.
5. Check off tasks to mark them complete, or edit/delete them anytime.

## API Endpoints

### Auth (`/api/auth`)
| Method | Route      | Description           | Access  |
|--------|-----------|------------------------|---------|
| POST   | /register | Register a new user    | Public  |
| POST   | /login    | Log in, returns JWT    | Public  |
| GET    | /profile  | Get current user info  | Private |

### Tasks (`/api/tasks`) — all require `Authorization: Bearer <token>`
| Method | Route          | Description                                  |
|--------|---------------|-----------------------------------------------|
| GET    | /              | List tasks (supports `?status=&priority=&search=`) |
| POST   | /              | Create a task                                 |
| GET    | /:id           | Get a single task                             |
| PUT    | /:id           | Update a task                                 |
| DELETE | /:id           | Delete a task                                 |
| PATCH  | /:id/toggle    | Toggle completion status                      |

## Security Notes
- Passwords are hashed with bcrypt before storage — never stored in plain text.
- JWTs are signed with a server-side secret and expire after 7 days by default.
- Each task is scoped to its owning user; the API rejects cross-user access.
- Remember to set a long, random `JWT_SECRET` in production and never commit `.env` files.

## Possible Next Steps
- Add task due-date reminders/notifications
- Add pagination for large task lists
- Add task categories/tags beyond priority
- Deploy backend (Render/Railway) and frontend (Vercel/Netlify)
