#!/bin/bash

echo "===================================="
echo "Smart Task Manager - Setup Script"
echo "===================================="
echo ""

echo "Step 1: Installing root dependencies..."
npm install

echo ""
echo "Step 2: Installing backend dependencies..."
cd backend
npm install
cd ..

echo ""
echo "Step 3: Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo ""
echo "===================================="
echo "Setup Complete!"
echo "===================================="
echo ""
echo "Next steps:"
echo "1. Copy backend/.env.example to backend/.env"
echo "2. Copy frontend/.env.local.example to frontend/.env.local (optional)"
echo "3. Start PostgreSQL: docker-compose up -d"
echo "4. Run the app: npm run dev"
echo ""

