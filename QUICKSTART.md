# Quick Start Guide

Get the Smart Task Manager up and running in minutes!

## Prerequisites

- Node.js (v18+)
- Docker (optional, for PostgreSQL)
- npm or yarn

## 🚀 Quick Start

### 1. Start PostgreSQL Database

Using Docker (recommended):
```bash
docker-compose up -d
```

### 2. Install Dependencies

**Option A: Automated (Windows)**
```bash
setup.bat
```

**Option B: Automated (Mac/Linux)**
```bash
chmod +x setup.sh
./setup.sh
```

**Option C: Manual**
```bash
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

### 3. Configure Environment Variables

**Backend:**
Copy `backend/.env.example` to `backend/.env` and update if needed.

Default values:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=task_manager
JWT_SECRET=your-super-secret-key-change-this-in-production
PORT=3001
```

**Frontend (Optional):**
Create `frontend/.env.local` if you need custom API URL.

### 4. Run the Application

**Run both backend and frontend:**
```bash
npm run dev
```

Or run them separately:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 5. Access the Application

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## 🎯 Test the Application

1. Go to http://localhost:3000
2. Click "Register" to create an account
3. Enter your name, email, and password (min 6 characters)
4. You'll be automatically logged in
5. View your dashboard with profile information
6. Click "Logout" to sign out

## 🧪 Test API Endpoints

Using curl:

```bash
# Register a user
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'

# Login
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get profile (replace TOKEN with the token from login response)
curl -X POST http://localhost:3001/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🐛 Troubleshooting

### PostgreSQL Connection Issues

If you get database connection errors:

1. Make sure PostgreSQL is running:
   ```bash
   docker-compose ps
   ```

2. Check if the container is running:
   ```bash
   docker ps | grep task_manager_db
   ```

3. Restart the database:
   ```bash
   docker-compose restart
   ```

### Port Already in Use

If you get "port already in use" errors:

- Backend (port 3001): Change `PORT` in `backend/.env`
- Frontend (port 3000): Kill the process using port 3000 or use a different port

### Module Not Found Errors

If you get module errors:

1. Delete `node_modules` folders:
   ```bash
   rm -rf backend/node_modules frontend/node_modules
   ```

2. Reinstall:
   ```bash
   cd backend && npm install && cd ..
   cd frontend && npm install && cd ..
   ```

## 📚 Next Steps

- Read the full [README.md](README.md) for detailed information
- Explore the codebase structure
- Customize the authentication logic
- Add your own features and endpoints

## 💡 Tips

- Use Postman or Insomnia to test API endpoints easily
- Check the browser console for frontend errors
- Check the terminal for backend logs
- The database schema is auto-created (TypeORM synchronize: true)

