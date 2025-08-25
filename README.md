# Task 5 - Integrated Web Application

A complete full-stack web application with Angular frontend, Node.js/Express backend, MySQL database, and JWT authentication system.

## 🚀 Features

### Core Functionality
- **User Authentication**: JWT-based login/signup with secure password hashing
- **Task Management**: Create, read, update, delete tasks with categories
- **Category Organization**: Organize tasks with color-coded categories
- **User Dashboard**: Statistics and progress tracking
- **Responsive Design**: Mobile-friendly interface with Bootstrap

### Technical Features
- **Frontend**: Angular 16 with TypeScript, reactive forms, and routing
- **Backend**: Node.js with Express.js, RESTful API design
- **Database**: MySQL with proper indexing and relationships
- **Security**: JWT tokens, password hashing, CORS protection, rate limiting
- **Deployment**: Docker containerization, cloud deployment ready

## 📁 Project Structure

```
Task-5/
├── backend/                 # Node.js/Express backend
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Authentication, validation, error handling
│   │   ├── models/          # Database models (User, Task, Category)
│   │   ├── routes/          # API routes
│   │   ├── config/          # Database configuration
│   │   └── app.js           # Express app setup
│   ├── package.json
│   ├── server.js            # Server entry point
│   ├── Dockerfile           # Docker configuration
│   └── .env.example         # Environment variables template
├── frontend/                # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/  # Angular components
│   │   │   ├── services/    # HTTP services
│   │   │   ├── guards/      # Route guards
│   │   │   ├── interceptors/# HTTP interceptors
│   │   │   ├── models/      # TypeScript interfaces
│   │   │   └── app.module.ts
│   │   ├── environments/    # Environment configs
│   │   └── styles.scss      # Global styles
│   ├── package.json
│   ├── angular.json
│   ├── Dockerfile           # Docker configuration
│   └── nginx.conf           # Nginx configuration
├── database/                # Database scripts
│   └── init.sql            # Database initialization with sample data
├── deployment/              # Deployment configurations
│   ├── docker-compose.yml   # Multi-container setup
│   ├── nginx.conf          # Production nginx config
│   ├── deploy.sh           # Automated deployment script
│   └── heroku.yml          # Heroku deployment config
├── DEPLOYMENT.md           # Detailed deployment guide
└── README.md
```

## 🛠️ Technology Stack

### Frontend
- **Angular 16**: Modern web framework with TypeScript
- **Bootstrap 5**: Responsive CSS framework
- **RxJS**: Reactive programming for HTTP requests
- **Angular Router**: Client-side routing with guards
- **Reactive Forms**: Form validation and handling

### Backend
- **Node.js 18**: JavaScript runtime
- **Express.js**: Web application framework
- **MySQL2**: Database driver with connection pooling
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT token generation and verification
- **Joi**: Request validation
- **CORS**: Cross-origin resource sharing
- **Helmet**: Security headers
- **Morgan**: HTTP request logging

### Database
- **MySQL 8.0**: Relational database
- **Proper indexing**: Optimized queries
- **Foreign key constraints**: Data integrity
- **Sample data**: Pre-populated for testing

### DevOps & Deployment
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration
- **Nginx**: Reverse proxy and static file serving
- **Heroku**: Cloud deployment platform
- **GitHub Actions**: CI/CD pipeline ready

## 🚀 Quick Start

### Prerequisites
- **XAMPP** (with Apache and MySQL) - Download from https://www.apachefriends.org/
- **Node.js 16+** and **npm** - Download from https://nodejs.org/
- **Git** (optional) - Download from https://git-scm.com/

### Step 1: Start XAMPP Services
1. Open **XAMPP Control Panel**
2. Click **Start** for **Apache** service
3. Click **Start** for **MySQL** service
4. Verify both services show **Running** status (green background)

### Step 2: Install Dependencies

**Backend Dependencies:**
```bash
cd Task-5/backend
npm install
```

**Frontend Dependencies:**
```bash
cd Task-5/frontend
npm install
```

### Step 3: Set Up Database

**Option A: Using phpMyAdmin (Recommended)**
1. Open browser and go to: `http://localhost/phpmyadmin`
2. Click **"New"** to create database
3. Database name: `task5_db`
4. Collation: `utf8mb4_unicode_ci`
5. Click **"Create"**
6. Select the `task5_db` database
7. Click **"Import"** tab
8. Choose file: `Task-5/database/init.sql`
9. Click **"Go"** to import

**Option B: Using Setup Script**
```bash
cd Task-5/backend
node setup-db.js
```

### Step 4: Configure Environment
The `.env` file is already configured for XAMPP defaults:
- Host: `localhost`
- User: `root`
- Password: (empty)
- Database: `task5_db`

### Step 5: Run the Application

**Start Backend (Terminal 1):**
```bash
cd Task-5/backend
npm start
```
✅ Backend runs on: `http://localhost:3000`

**Start Frontend (Terminal 2):**
```bash
cd Task-5/frontend
npm start
```
✅ Frontend runs on: `http://localhost:4200`

### Step 6: Access the Application
- **Main Application:** http://localhost:4200
- **Backend API:** http://localhost:3000
- **Health Check:** http://localhost:3000/health
- **Database Admin:** http://localhost/phpmyadmin

## 🔐 Demo Credentials

The application comes with pre-configured demo accounts:

- **Admin User**:
  - Email: `admin@example.com`
  - Password: `admin123`

- **Regular User**:
  - Email: `user@example.com`
  - Password: `user123`

## 📱 Application Features

### Authentication System
- User registration with validation
- Secure login with JWT tokens
- Password strength requirements
- Token refresh mechanism
- Protected routes with guards

### Task Management
- Create tasks with title, description, priority, and due date
- Organize tasks by categories
- Update task status (pending, in progress, completed)
- Delete tasks
- Filter and sort tasks
- Task statistics and progress tracking

### Category Management
- Create color-coded categories
- Edit category details
- Delete categories (tasks become uncategorized)
- Category-based task filtering

### User Dashboard
- Task completion statistics
- Progress visualization
- Quick action buttons
- Overdue task alerts
- High priority task notifications

### Responsive Design
- Mobile-first approach
- Bootstrap 5 components
- Collapsible sidebar navigation
- Touch-friendly interface

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password
- `POST /api/auth/logout` - Logout user

### Tasks
- `GET /api/tasks` - Get user tasks (with filtering)
- `POST /api/tasks` - Create new task
- `GET /api/tasks/:id` - Get task by ID
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/tasks/stats/summary` - Get task statistics

### Categories
- `GET /api/categories` - Get user categories
- `POST /api/categories` - Create new category
- `GET /api/categories/:id` - Get category by ID
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category
- `GET /api/categories/stats/summary` - Get category statistics

### Users (Admin only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/:id/stats` - Get user statistics

## 🐳 Docker Deployment

### Development Environment
```bash
# Start MySQL only
docker-compose up -d mysql

# Wait for MySQL to be ready
sleep 30

# Initialize database
docker-compose exec mysql mysql -u root -prootpassword task5_db < database/init.sql
```

### Production Environment
```bash
# Build and start all services
docker-compose --profile production up -d --build

# Check service status
docker-compose ps

# View logs
docker-compose logs -f backend
```

## ☁️ Cloud Deployment

### Heroku Deployment
```bash
# Install Heroku CLI and login
heroku login

# Create new app
heroku create your-app-name

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=$(openssl rand -base64 32)

# Add MySQL addon
heroku addons:create jawsdb:kitefin

# Deploy
git push heroku main
```

### AWS EC2 Deployment
```bash
# Launch Ubuntu 20.04 instance
# Install Docker and Docker Compose
# Clone repository and run production deployment
sudo docker-compose --profile production up -d --build
```

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

### End-to-End Testing
```bash
# Start application
npm run e2e
```

## 📊 Monitoring

### Health Checks
- Backend: `GET /health`
- Frontend: `GET /health` (when using Docker)
- Database: Connection pooling with automatic reconnection

### Logging
- Morgan HTTP request logging
- Console logging for development
- File logging for production (configurable)

### Performance
- Gzip compression enabled
- Static file caching
- Database query optimization
- Rate limiting protection

## 🔒 Security Features

### Authentication & Authorization
- JWT token-based authentication
- Password hashing with bcrypt
- Token expiration and refresh
- Role-based access control (user/admin)

### API Security
- CORS protection
- Helmet security headers
- Rate limiting
- Input validation with Joi
- SQL injection prevention

### Frontend Security
- Route guards for protected pages
- HTTP interceptors for token management
- XSS protection
- CSRF protection

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Error**
   ```bash
   # Check MySQL service
   sudo systemctl status mysql

   # Verify credentials in .env file
   # Check if database exists
   ```

2. **CORS Errors**
   ```bash
   # Verify FRONTEND_URL in backend .env
   # Check if frontend URL matches configuration
   ```

3. **JWT Token Issues**
   ```bash
   # Clear browser localStorage
   # Check JWT_SECRET in environment
   # Verify token expiration settings
   ```

4. **Port Already in Use**
   ```bash
   # Find process using port
   lsof -i :3000

   # Kill process
   kill -9 <PID>
   ```

## 📈 Performance Optimization

### Backend Optimizations
- Connection pooling for database
- Compression middleware
- Efficient database queries with indexes
- Caching headers for static content

### Frontend Optimizations
- Angular production build optimization
- Lazy loading for routes
- OnPush change detection strategy
- Tree shaking for smaller bundle size

### Database Optimizations
- Proper indexing on frequently queried columns
- Foreign key constraints for data integrity
- Query optimization with EXPLAIN

## 🔄 Development Workflow

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push and create pull request
git push origin feature/new-feature
```

### Code Quality
- ESLint for JavaScript/TypeScript
- Prettier for code formatting
- Husky for pre-commit hooks
- Jest for unit testing

## 📚 Additional Resources

- [Angular Documentation](https://angular.io/docs)
- [Express.js Guide](https://expressjs.com/en/guide/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Docker Documentation](https://docs.docker.com/)
- [Deployment Guide](./DEPLOYMENT.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Student Name**
Final Year Project - Task 5
Integrated Web Application with Angular and Node.js

---

**Note**: This is a complete, production-ready application demonstrating modern web development practices with Angular, Node.js, and MySQL. All security best practices have been implemented, and the application is ready for deployment in various environments.
