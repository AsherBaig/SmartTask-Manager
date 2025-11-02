# Database Setup Instructions

## Issue: PostgreSQL Authentication Failed

This error occurs because the backend needs to connect to PostgreSQL, but the credentials don't match.

## Solution

### Step 1: Create `.env` file

Create a file named `.env` in the `backend` folder with this content:

```env
# Database Configuration - UPDATE WITH YOUR POSTGRES PASSWORD
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=admin
DB_NAME=task_manager

# JWT Secret
JWT_SECRET=your-super-secret-key-change-this-in-production

# Server Port
PORT=3001
```

**Important:** Replace `YOUR_POSTGRES_PASSWORD` with your actual PostgreSQL password.

### Step 2: Create the Database

Open pgAdmin or psql and run:

```sql
CREATE DATABASE task_manager;
```

### Step 3: Make Sure PostgreSQL is Running

Check if PostgreSQL service is running on your Windows machine.

### Step 4: Restart Backend

```bash
npm run dev
```

## Alternative: Use Docker (if you have Docker Desktop installed)

1. Start Docker Desktop
2. Run: `docker-compose up -d`
3. This will create a PostgreSQL container with the default credentials

