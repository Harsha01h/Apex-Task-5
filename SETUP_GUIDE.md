# Task-5 Complete Setup Guide

This guide will help you set up and run the complete integrated BlogApp project with Angular frontend and Node.js backend.

## 🚀 Quick Start (Recommended)

### Prerequisites
- **XAMPP** (with Apache and MySQL)
- **Node.js 16+** and **npm**
- **Git** (optional, for version control)

### Step 1: Start XAMPP Services
1. Open **XAMPP Control Panel**
2. Start **Apache** service
3. Start **MySQL** service
4. Verify both services are running (green status)

### Step 2: Set Up Database
1. Open your browser and go to: `http://localhost/phpmyadmin`
2. Click **"New"** to create a new database
3. Database name: `task5_db`
4. Collation: `utf8mb4_unicode_ci`
5. Click **"Create"**
6. Select the `task5_db` database
7. Click **"Import"** tab
8. Choose file: `Task-5/database/init.sql`
9. Click **"Go"** to import

### Step 3: Install Dependencies

**Backend:**
```bash
cd Task-5/backend
npm install
```

**Frontend:**
```bash
cd Task-5/frontend
npm install
```

### Step 4: Configure Environment
The `.env` file is already configured for XAMPP defaults:
- Database: `task5_db`
- User: `root`
- Password: (empty)
- Host: `localhost`
- Port: `3306`

### Step 5: Run the Application

**Start Backend (Terminal 1):**
```bash
cd Task-5/backend
npm start
```
Backend will run on: `http://localhost:3000`

**Start Frontend (Terminal 2):**
```bash
cd Task-5/frontend
npm start
```
Frontend will run on: `http://localhost:4200`

### Step 6: Access the Application
- **Frontend:** http://localhost:4200
- **Backend API:** http://localhost:3000
- **Health Check:** http://localhost:3000/health

## 🔐 Demo Login Credentials

The database comes with pre-configured demo accounts:

**Admin User:**
- Email: `admin@example.com`
- Password: `admin123`

**Regular User:**
- Email: `user@example.com`
- Password: `user123`

## 📱 Application Features

### ✅ Completed Integrations
- **User Authentication** - JWT-based login/signup
- **Task Management** - Full CRUD operations
- **Category Management** - Organize tasks by categories
- **User Dashboard** - Statistics and progress tracking
- **Responsive Design** - Mobile-friendly interface
- **API Integration** - Angular frontend connected to Node.js backend
- **Database Integration** - MySQL with proper relationships

### 🔧 API Endpoints Available

**Authentication:**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

**Tasks:**
- `GET /api/tasks` - Get user tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

**Categories:**
- `GET /api/categories` - Get user categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

## 🛠️ Development Commands

### Backend Commands
```bash
cd Task-5/backend
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm test           # Run tests
```

### Frontend Commands
```bash
cd Task-5/frontend
npm start          # Start development server
npm run build      # Build for production
npm run build:prod # Build for production (optimized)
npm test           # Run tests
```

## 🐳 Docker Deployment (Optional)

If you prefer Docker deployment:

```bash
cd Task-5
docker-compose up -d
```

This will start:
- MySQL database on port 3306
- Backend API on port 3000
- Frontend on port 4200

## 🚨 Troubleshooting

### Common Issues

**1. Database Connection Error**
- Ensure XAMPP MySQL is running
- Check if `task5_db` database exists in phpMyAdmin
- Verify `.env` file has correct database credentials

**2. Port Already in Use**
- Backend (3000): `netstat -ano | findstr :3000`
- Frontend (4200): `netstat -ano | findstr :4200`
- Kill process: `taskkill /PID <PID> /F`

**3. CORS Errors**
- Ensure backend is running on port 3000
- Check `FRONTEND_URL` in backend `.env` file
- Verify frontend is running on port 4200

**4. JWT Token Issues**
- Clear browser localStorage
- Check `JWT_SECRET` in backend `.env`
- Re-login to get new token

**5. npm install Errors**
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## 📊 Project Structure

```
Task-5/
├── backend/                 # Node.js/Express backend
│   ├── src/
│   │   ├── controllers/     # API controllers
│   │   ├── middleware/      # Authentication & validation
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   └── config/          # Database configuration
│   ├── .env                 # Environment variables
│   ├── package.json         # Backend dependencies
│   └── server.js            # Server entry point
├── frontend/                # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/  # Angular components
│   │   │   ├── services/    # HTTP services
│   │   │   ├── guards/      # Route guards
│   │   │   └── models/      # TypeScript interfaces
│   │   └── environments/    # Environment configs
│   ├── package.json         # Frontend dependencies
│   └── angular.json         # Angular configuration
├── database/
│   └── init.sql            # Database initialization script
└── README.md               # Main documentation
```

## 🎯 Next Steps

After successful setup, you can:

1. **Explore the Application**
   - Register new users
   - Create and manage tasks
   - Organize tasks with categories
   - View dashboard statistics

2. **Customize the Application**
   - Modify UI components in `frontend/src/app/components/`
   - Add new API endpoints in `backend/src/routes/`
   - Update database schema in `database/init.sql`

3. **Deploy to Production**
   - Use Docker for containerized deployment
   - Deploy to cloud platforms (Heroku, AWS, etc.)
   - Set up CI/CD pipelines

## 📞 Support

If you encounter any issues:
1. Check this troubleshooting guide
2. Verify all services are running
3. Check browser console for frontend errors
4. Check terminal output for backend errors
5. Review the detailed README.md for more information

---

**🎉 Congratulations!** You now have a complete, integrated full-stack web application running locally!
