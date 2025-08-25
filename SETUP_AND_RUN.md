# 🚀 Task 5 - Complete Setup and Running Guide

This guide will help you set up and run the complete Task 5 integrated web application from scratch.

## 📋 Prerequisites

Before starting, ensure you have the following installed:

- **Node.js 16+** and **npm** ([Download here](https://nodejs.org/))
- **MySQL 8.0+** ([Download here](https://dev.mysql.com/downloads/))
- **Git** ([Download here](https://git-scm.com/))

### Verify Prerequisites
```bash
node --version    # Should be 16+
npm --version     # Should be 8+
mysql --version   # Should be 8.0+
git --version     # Any recent version
```

## 🎯 Quick Start (Recommended)

### Step 1: Clone and Setup
```bash
# Clone the repository (or extract if you have the files)
cd Task-5

# Make deployment script executable and install dependencies
npm run setup
```

### Step 2: Database Setup
```bash
# Start MySQL service
# On Windows: Start MySQL from Services or MySQL Workbench
# On macOS: brew services start mysql
# On Linux: sudo systemctl start mysql

# Create database and user
mysql -u root -p
```

In MySQL console, run:
```sql
CREATE DATABASE task5_db;
CREATE USER 'task5_user'@'localhost' IDENTIFIED BY 'task5_password';
GRANT ALL PRIVILEGES ON task5_db.* TO 'task5_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Step 3: Initialize Database
```bash
# Import the database schema and sample data
mysql -u task5_user -p task5_db < database/init.sql
# Enter password: task5_password
```

### Step 4: Configure Backend
```bash
cd backend

# Create environment file from example
cp .env.example .env

# Edit the .env file with your settings (optional - defaults should work)
# The default settings are configured for local development
```

### Step 5: Start the Application
```bash
# Terminal 1: Start Backend
cd backend
npm run dev

# Terminal 2: Start Frontend (in a new terminal)
cd frontend
npm start
```

### Step 6: Access the Application
- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:3000
- **Health Check**: http://localhost:3000/health

## 🔐 Demo Login Credentials

The application comes with pre-configured demo accounts:

### Admin Account
- **Email**: `admin@example.com`
- **Password**: `admin123`
- **Features**: Full access to all features + admin panel

### Regular User Account
- **Email**: `user@example.com`
- **Password**: `user123`
- **Features**: Standard user features

## 🧪 Testing the Application

### 1. Login Test
1. Go to http://localhost:4200
2. You'll be redirected to the login page
3. Use either demo account to login
4. You should be redirected to the dashboard

### 2. Dashboard Test
- View task statistics
- Check progress charts
- Verify quick action buttons work

### 3. Task Management Test
1. Click "Tasks" in the sidebar
2. Create a new task using the "New Task" button
3. Edit an existing task
4. Change task status using the status buttons
5. Delete a task

### 4. Category Management Test
1. Click "Categories" in the sidebar
2. Create a new category with a custom color
3. Edit category details
4. Assign tasks to categories

### 5. API Test
Test the backend API directly:
```bash
# Health check
curl http://localhost:3000/health

# Login (get JWT token)
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"user123"}'

# Get tasks (replace YOUR_JWT_TOKEN with actual token)
curl -X GET http://localhost:3000/api/tasks \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🐳 Docker Alternative (Optional)

If you prefer using Docker:

```bash
# Start with Docker Compose
cd deployment
docker-compose up -d mysql

# Wait for MySQL to start (30 seconds)
sleep 30

# Initialize database
docker-compose exec mysql mysql -u root -prootpassword task5_db < ../database/init.sql

# For production deployment
docker-compose --profile production up -d --build
```

## 🔧 Troubleshooting

### Common Issues and Solutions

#### 1. Database Connection Error
```bash
# Check if MySQL is running
# Windows: Check Services
# macOS: brew services list | grep mysql
# Linux: sudo systemctl status mysql

# Verify database exists
mysql -u task5_user -p -e "SHOW DATABASES;"
```

#### 2. Port Already in Use
```bash
# Find what's using port 3000
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Kill the process
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows
```

#### 3. Node Modules Issues
```bash
# Clear and reinstall
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

#### 4. CORS Errors
- Ensure backend is running on port 3000
- Check that FRONTEND_URL in backend/.env matches your frontend URL
- Clear browser cache and cookies

#### 5. JWT Token Issues
- Clear browser localStorage: F12 → Application → Local Storage → Clear
- Check JWT_SECRET in backend/.env
- Restart the backend server

## 📱 Application Features to Test

### ✅ Authentication System
- [x] User registration with validation
- [x] User login with JWT tokens
- [x] Password strength requirements
- [x] Protected routes
- [x] Logout functionality

### ✅ Task Management
- [x] Create tasks with all fields
- [x] View task list with filtering
- [x] Edit task details
- [x] Update task status
- [x] Delete tasks
- [x] Task statistics

### ✅ Category Management
- [x] Create categories with colors
- [x] Edit category details
- [x] Delete categories
- [x] Assign tasks to categories

### ✅ User Interface
- [x] Responsive design
- [x] Mobile-friendly navigation
- [x] Real-time updates
- [x] Form validation
- [x] Error handling
- [x] Success notifications

### ✅ Security Features
- [x] JWT authentication
- [x] Password hashing
- [x] CORS protection
- [x] Rate limiting
- [x] Input validation

## 🎉 Success Indicators

You'll know everything is working correctly when:

1. ✅ Both frontend and backend start without errors
2. ✅ You can login with demo credentials
3. ✅ Dashboard shows statistics and charts
4. ✅ You can create, edit, and delete tasks
5. ✅ You can create and manage categories
6. ✅ All navigation links work
7. ✅ Forms validate properly
8. ✅ Real-time updates work
9. ✅ Mobile responsive design works
10. ✅ API endpoints respond correctly

## 📞 Need Help?

If you encounter any issues:

1. **Check the console logs** in both terminal windows
2. **Check browser developer tools** (F12) for frontend errors
3. **Verify all prerequisites** are installed and running
4. **Follow the troubleshooting steps** above
5. **Check the DEPLOYMENT.md** file for advanced configuration

## 🎯 Next Steps

Once everything is running:

1. **Explore the application** with different user roles
2. **Test all CRUD operations** thoroughly
3. **Try the mobile responsive design**
4. **Test API endpoints** with tools like Postman
5. **Review the code structure** to understand the architecture
6. **Consider deploying** to a cloud platform using the deployment guide

---

**Congratulations!** 🎉 You now have a fully functional, production-ready web application with Angular frontend, Node.js backend, MySQL database, and JWT authentication!
