# Smart Task Manager

A full-stack web application built with Next.js (frontend) and NestJS (backend), featuring JWT authentication and PostgreSQL database.

## 🚀 Features

- **Backend (NestJS)**
  - RESTful API with TypeScript
  - JWT authentication
  - PostgreSQL database with TypeORM
  - Password encryption with bcrypt
  - Input validation
  - CORS enabled

- **Frontend (Next.js)**
  - Modern React with TypeScript
  - Authentication pages (Login/Register)
  - Protected dashboard
  - Beautiful UI with gradients
  - Auth context for state management

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd Smart-Task_Manager
```

### 2. Set up the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=task_manager
JWT_SECRET=your-super-secret-key-change-this-in-production
PORT=3001
```

### 3. Set up PostgreSQL

You can either use Docker (recommended) or install PostgreSQL locally.

#### Option A: Using Docker (Recommended)

```bash
docker-compose up -d
```

#### Option B: Local PostgreSQL

Make sure PostgreSQL is running and create a database:

```sql
CREATE DATABASE task_manager;
```

### 4. Set up the Frontend

```bash
cd ../frontend
npm install
```

Create a `.env.local` file in the frontend directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/auth
```

## 🏃 Running the Application

### Start PostgreSQL (if using Docker)

```bash
docker-compose up -d
```

### Backend

```bash
cd backend
npm run dev
```

The backend will run on http://localhost:3001

### Frontend

In a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will run on http://localhost:3000

### Quick Start (Root Level)

You can install all dependencies and run both frontend and backend simultaneously:

```bash
# Install all dependencies
npm run install:all

# Run both projects
npm run dev
```

## 📝 API Endpoints

### Authentication

- `POST /auth/register` - Register a new user
  - Body: `{ email, password, name }`

- `POST /auth/login` - Login user
  - Body: `{ email, password }`
  - Returns: `{ access_token, user }`

- `POST /auth/profile` - Get user profile (requires JWT token)
  - Headers: `Authorization: Bearer <token>`

## 🎨 Usage

1. Open http://localhost:3000
2. Click "Register" to create a new account
3. Fill in your name, email, and password (min 6 characters)
4. After registration, you'll be automatically logged in
5. You'll see your dashboard with profile information
6. Click "Logout" to sign out

## 🧪 Testing

To test the API endpoints directly, you can use tools like Postman or curl:

```bash
# Register
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'

# Login
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get Profile (replace TOKEN with actual token)
curl -X POST http://localhost:3001/auth/profile \
  -H "Authorization: Bearer TOKEN"
```

## 📁 Project Structure

```
Smart-Task_Manager/
├── backend/
│   ├── src/
│   │   ├── auth/
│   │   │   ├── entities/user.entity.ts
│   │   │   ├── dto/
│   │   │   ├── strategies/
│   │   │   ├── guards/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   └── auth.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── dashboard/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── globals.css
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx
│   │   └── lib/
│   │       └── api.ts
│   └── package.json
└── README.md
```

## 🔒 Security

- Passwords are hashed using bcrypt
- JWT tokens for secure authentication
- Input validation on both client and server
- Environment variables for sensitive data
- CORS configured for security

## 🚧 Future Enhancements

- Task CRUD operations
- File uploads
- Email verification
- Password reset functionality
- Real-time notifications
- Dark mode toggle

## 📚 Additional Resources

- [Quick Start Guide](QUICKSTART.md) - Get started quickly
- [NestJS Documentation](https://docs.nestjs.com/)
- [Next.js Documentation](https://nextjs.org/docs)

## 📄 License

MIT

