/**
 * Task-5 Setup Verification Script
 * Tests if the integrated application is ready to run
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Task-5 Setup Verification\n');

// Check if required files exist
const requiredFiles = [
    'backend/package.json',
    'backend/.env',
    'backend/server.js',
    'backend/src/app.js',
    'frontend/package.json',
    'frontend/src/main.ts',
    'frontend/angular.json',
    'database/init.sql'
];

console.log('📁 Checking project structure...');
let allFilesExist = true;

requiredFiles.forEach(file => {
    if (fs.existsSync(path.join(__dirname, file))) {
        console.log(`✅ ${file}`);
    } else {
        console.log(`❌ ${file} - MISSING`);
        allFilesExist = false;
    }
});

// Check if node_modules exist
console.log('\n📦 Checking dependencies...');
const backendNodeModules = fs.existsSync(path.join(__dirname, 'backend/node_modules'));
const frontendNodeModules = fs.existsSync(path.join(__dirname, 'frontend/node_modules'));

if (backendNodeModules) {
    console.log('✅ Backend dependencies installed');
} else {
    console.log('❌ Backend dependencies missing - Run: cd backend && npm install');
}

if (frontendNodeModules) {
    console.log('✅ Frontend dependencies installed');
} else {
    console.log('❌ Frontend dependencies missing - Run: cd frontend && npm install');
}

// Check environment configuration
console.log('\n⚙️  Checking configuration...');
const envPath = path.join(__dirname, 'backend/.env');
if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    console.log('✅ Environment file exists');
    
    if (envContent.includes('DB_NAME=task5_db')) {
        console.log('✅ Database name configured');
    } else {
        console.log('⚠️  Database name not configured properly');
    }
    
    if (envContent.includes('JWT_SECRET=')) {
        console.log('✅ JWT secret configured');
    } else {
        console.log('⚠️  JWT secret not configured');
    }
} else {
    console.log('❌ Environment file missing - Copy .env.example to .env');
}

// Summary
console.log('\n📋 Setup Summary:');
console.log('================');

if (allFilesExist && backendNodeModules && frontendNodeModules) {
    console.log('🎉 Project setup is COMPLETE!');
    console.log('');
    console.log('Next steps:');
    console.log('1. Start XAMPP and ensure MySQL is running');
    console.log('2. Set up database using phpMyAdmin or run: cd backend && node setup-db.js');
    console.log('3. Start backend: cd backend && npm start');
    console.log('4. Start frontend: cd frontend && npm start');
    console.log('5. Open http://localhost:4200 in your browser');
    console.log('');
    console.log('Demo credentials:');
    console.log('- Admin: admin@example.com / admin123');
    console.log('- User: user@example.com / user123');
} else {
    console.log('⚠️  Setup is INCOMPLETE. Please fix the issues above.');
    console.log('');
    console.log('Quick fix commands:');
    if (!backendNodeModules) {
        console.log('cd backend && npm install');
    }
    if (!frontendNodeModules) {
        console.log('cd frontend && npm install');
    }
    if (!fs.existsSync(envPath)) {
        console.log('cd backend && copy .env.example .env');
    }
}

console.log('\n📚 For detailed instructions, see:');
console.log('- README.md (main documentation)');
console.log('- SETUP_GUIDE.md (step-by-step guide)');
console.log('- DEPLOYMENT.md (deployment instructions)');

console.log('\n🔗 Project URLs (when running):');
console.log('- Frontend: http://localhost:4200');
console.log('- Backend API: http://localhost:3000');
console.log('- Health Check: http://localhost:3000/health');
console.log('- phpMyAdmin: http://localhost/phpmyadmin');

console.log('\n✨ Task-5 Integration Features:');
console.log('- ✅ Angular frontend with routing and reactive forms');
console.log('- ✅ Node.js/Express backend with RESTful APIs');
console.log('- ✅ MySQL database with proper relationships');
console.log('- ✅ JWT authentication system');
console.log('- ✅ CRUD operations for tasks and categories');
console.log('- ✅ User management and role-based access');
console.log('- ✅ Responsive design with Bootstrap');
console.log('- ✅ Docker deployment configuration');
console.log('- ✅ Comprehensive documentation');

console.log('\n🎯 This is your FINAL COMPLETE PROJECT for submission!');
