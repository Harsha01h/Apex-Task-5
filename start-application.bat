@echo off
echo ========================================
echo    TASK-5 COMPLETE FULL-STACK APP
echo ========================================
echo.

:: Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

:: Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed or not in PATH
    pause
    exit /b 1
)

echo ✅ Node.js and npm are installed
echo.

:: Check if backend dependencies are installed
if not exist "backend\node_modules" (
    echo 📦 Installing backend dependencies...
    cd backend
    npm install
    if %errorlevel% neq 0 (
        echo ❌ Failed to install backend dependencies
        pause
        exit /b 1
    )
    cd ..
    echo ✅ Backend dependencies installed
) else (
    echo ✅ Backend dependencies already installed
)

:: Check if frontend dependencies are installed
if not exist "frontend\node_modules" (
    echo 📦 Installing frontend dependencies...
    cd frontend
    npm install
    if %errorlevel% neq 0 (
        echo ❌ Failed to install frontend dependencies
        pause
        exit /b 1
    )
    cd ..
    echo ✅ Frontend dependencies installed
) else (
    echo ✅ Frontend dependencies already installed
)

echo.
echo 🚀 Starting Task-5 Complete Full-Stack Application...
echo.

:: Start backend in a new window
echo 🔧 Starting Backend Server (Port 3000)...
start "Task-5 Backend" cmd /k "cd /d %cd%\backend && npm start"

:: Wait a moment for backend to start
timeout /t 3 /nobreak >nul

:: Start frontend in a new window
echo 🎨 Starting Frontend Server (Port 4200)...
start "Task-5 Frontend" cmd /k "cd /d %cd%\frontend && npm start"

:: Wait a moment for frontend to start
timeout /t 5 /nobreak >nul

echo.
echo ========================================
echo    APPLICATION STARTED SUCCESSFULLY!
echo ========================================
echo.
echo 🌐 Frontend: http://localhost:4200
echo 🔧 Backend API: http://localhost:3000
echo 🏥 Health Check: http://localhost:3000/health
echo.
echo 📚 FEATURES AVAILABLE:
echo ✅ User Registration & Authentication
echo ✅ Task Management (CRUD Operations)
echo ✅ Category Management
echo ✅ File Upload System
echo ✅ Real-time Notifications
echo ✅ Advanced Search & Filtering
echo ✅ Analytics & Reporting
echo ✅ Dashboard with Statistics
echo ✅ Responsive Design
echo ✅ Demo Mode (No Database Required)
echo.
echo 🎯 DEMO CREDENTIALS:
echo Email: test@example.com
echo Password: Password123
echo.
echo 💡 TIPS:
echo - The app runs in DEMO MODE without MySQL
echo - Start XAMPP MySQL for full database functionality
echo - All features work in demo mode with mock data
echo - Check the browser console for detailed logs
echo.
echo 🔗 QUICK LINKS:
echo - Registration: http://localhost:4200/register
echo - Login: http://localhost:4200/login
echo - Dashboard: http://localhost:4200/dashboard
echo - Tasks: http://localhost:4200/tasks
echo - Categories: http://localhost:4200/categories
echo.
echo Press any key to open the application in your browser...
pause >nul

:: Open the application in default browser
start http://localhost:4200

echo.
echo 🎉 Task-5 Complete Full-Stack Application is now running!
echo.
echo To stop the application:
echo 1. Close the Backend and Frontend terminal windows
echo 2. Or press Ctrl+C in each terminal
echo.
echo For support, check the README.md file
echo.
pause
