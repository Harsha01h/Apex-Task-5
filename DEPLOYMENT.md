# Task 5 - Deployment Guide

This guide provides step-by-step instructions for deploying the Task 5 integrated web application in different environments.

## 📋 Prerequisites

### Local Development
- Node.js 16+ and npm
- MySQL 8.0+
- Git

### Docker Deployment
- Docker and Docker Compose
- Git

### Cloud Deployment
- Heroku CLI (for Heroku)
- AWS CLI (for AWS)
- Git

## 🚀 Quick Start

### Option 1: Automated Deployment Script

```bash
# Make the script executable
chmod +x deployment/deploy.sh

# Local development
./deployment/deploy.sh local

# Production with Docker
./deployment/deploy.sh production

# Heroku deployment
./deployment/deploy.sh heroku
```

## 🔧 Manual Setup Instructions

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Task-5
   ```

2. **Setup MySQL Database**
   ```bash
   # Start MySQL service
   sudo systemctl start mysql  # Linux
   brew services start mysql   # macOS

   # Create database and user
   mysql -u root -p
   CREATE DATABASE task5_db;
   CREATE USER 'task5_user'@'localhost' IDENTIFIED BY 'task5_password';
   GRANT ALL PRIVILEGES ON task5_db.* TO 'task5_user'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;

   # Import initial data
   mysql -u task5_user -p task5_db < database/init.sql
   ```

3. **Backend Setup**
   ```bash
   cd backend
   
   # Install dependencies
   npm install
   
   # Create environment file
   cp .env.example .env
   
   # Edit .env with your configuration
   nano .env
   
   # Start development server
   npm run dev
   ```

4. **Frontend Setup**
   ```bash
   cd frontend
   
   # Install dependencies
   npm install
   
   # Start development server
   npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:3000
   - API Documentation: http://localhost:3000/health

### Docker Production Deployment

1. **Prepare environment**
   ```bash
   cd deployment
   
   # Copy and edit environment variables
   cp ../backend/.env.example ../backend/.env
   # Edit the .env file with production values
   ```

2. **Build and start services**
   ```bash
   # Start MySQL first
   docker-compose up -d mysql
   
   # Wait for MySQL to be ready (30 seconds)
   sleep 30
   
   # Start all services
   docker-compose --profile production up -d --build
   ```

3. **Initialize database**
   ```bash
   # Import database schema
   docker-compose exec mysql mysql -u root -prootpassword task5_db < ../database/init.sql
   ```

4. **Verify deployment**
   ```bash
   # Check service status
   docker-compose ps
   
   # Check logs
   docker-compose logs backend
   docker-compose logs frontend
   
   # Test health endpoint
   curl http://localhost/health
   ```

### Heroku Cloud Deployment

1. **Install Heroku CLI**
   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku
   
   # Ubuntu/Debian
   curl https://cli-assets.heroku.com/install.sh | sh
   
   # Windows
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login and create app**
   ```bash
   heroku login
   heroku create your-app-name
   ```

3. **Configure environment variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=$(openssl rand -base64 32)
   heroku config:set JWT_EXPIRES_IN=24h
   heroku config:set FRONTEND_URL=https://your-app-name.herokuapp.com
   ```

4. **Add database addon**
   ```bash
   heroku addons:create jawsdb:kitefin
   ```

5. **Deploy application**
   ```bash
   # Add heroku remote
   heroku git:remote -a your-app-name
   
   # Deploy
   git push heroku main
   
   # Initialize database
   heroku run "node scripts/init-db.js"
   ```

### AWS Deployment

1. **Setup EC2 instance**
   ```bash
   # Launch Ubuntu 20.04 LTS instance
   # Configure security groups (ports 22, 80, 443, 3000)
   
   # Connect to instance
   ssh -i your-key.pem ubuntu@your-instance-ip
   ```

2. **Install dependencies**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Install Docker
   sudo apt-get install docker.io docker-compose -y
   sudo usermod -aG docker ubuntu
   
   # Install MySQL
   sudo apt-get install mysql-server -y
   ```

3. **Deploy application**
   ```bash
   # Clone repository
   git clone <repository-url>
   cd Task-5
   
   # Setup environment
   cp backend/.env.example backend/.env
   # Edit with production values
   
   # Deploy with Docker
   cd deployment
   sudo docker-compose --profile production up -d --build
   ```

4. **Configure domain and SSL**
   ```bash
   # Install Certbot
   sudo apt-get install certbot python3-certbot-nginx -y
   
   # Get SSL certificate
   sudo certbot --nginx -d your-domain.com
   ```

## 🔐 Environment Variables

### Backend (.env)
```bash
# Server Configuration
PORT=3000
NODE_ENV=production

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=task5_db
DB_USER=task5_user
DB_PASSWORD=your_secure_password

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=24h

# CORS Configuration
FRONTEND_URL=http://localhost:4200

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend (environment.prod.ts)
```typescript
export const environment = {
  production: true,
  apiUrl: '/api',
  appName: 'Task Manager',
  version: '1.0.0'
};
```

## 🔍 Monitoring and Maintenance

### Health Checks
```bash
# Backend health
curl http://localhost:3000/health

# Frontend health (with Docker)
curl http://localhost/health

# Database connection
docker-compose exec mysql mysql -u task5_user -p -e "SELECT 1"
```

### Logs
```bash
# Docker logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql

# Application logs
tail -f backend/logs/app.log
```

### Backup Database
```bash
# Local backup
mysqldump -u task5_user -p task5_db > backup_$(date +%Y%m%d_%H%M%S).sql

# Docker backup
docker-compose exec mysql mysqldump -u task5_user -p task5_db > backup_$(date +%Y%m%d_%H%M%S).sql
```

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Failed**
   ```bash
   # Check MySQL status
   sudo systemctl status mysql
   
   # Check Docker MySQL
   docker-compose logs mysql
   
   # Verify credentials
   mysql -u task5_user -p task5_db
   ```

2. **CORS Errors**
   ```bash
   # Check FRONTEND_URL in backend .env
   # Ensure it matches your frontend URL
   ```

3. **JWT Token Issues**
   ```bash
   # Generate new JWT secret
   openssl rand -base64 32
   
   # Update JWT_SECRET in environment
   ```

4. **Port Already in Use**
   ```bash
   # Find process using port
   lsof -i :3000
   
   # Kill process
   kill -9 <PID>
   ```

### Performance Optimization

1. **Enable Gzip Compression** (already configured in Nginx)
2. **Use CDN** for static assets
3. **Database Indexing** (already included in init.sql)
4. **Caching** with Redis (optional enhancement)

## 📊 Monitoring

### Application Metrics
- Response times
- Error rates
- Database query performance
- Memory usage
- CPU utilization

### Recommended Tools
- **Monitoring**: New Relic, DataDog
- **Logging**: ELK Stack, Splunk
- **Uptime**: Pingdom, UptimeRobot

## 🔄 CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Deploy to server
      run: |
        ssh user@server 'cd /app && git pull && docker-compose up -d --build'
```

## 📞 Support

For deployment issues:
1. Check the troubleshooting section
2. Review application logs
3. Verify environment configuration
4. Test database connectivity

---

**Note**: Always use strong passwords and secure JWT secrets in production environments. Regularly update dependencies and monitor for security vulnerabilities.
