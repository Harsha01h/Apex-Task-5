/**
 * Database Setup Script
 * Creates database and tables if they don't exist
 */

require('dotenv').config({ path: './backend/.env' });
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function setupDatabase() {
    console.log('🚀 Starting database setup...');
    
    try {
        // Connect to MySQL without specifying database
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            port: parseInt(process.env.DB_PORT) || 3306,
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || ''
        });

        console.log('✅ Connected to MySQL server');

        // Create database if it doesn't exist
        const dbName = process.env.DB_NAME || 'task5_db';
        await connection.execute(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
        console.log(`✅ Database '${dbName}' created or already exists`);

        // Use the database
        await connection.execute(`USE \`${dbName}\``);
        console.log(`✅ Using database '${dbName}'`);

        // Read and execute the init.sql file
        const sqlFilePath = path.join(__dirname, 'database', 'init.sql');
        if (fs.existsSync(sqlFilePath)) {
            const sqlContent = fs.readFileSync(sqlFilePath, 'utf8');
            
            // Split SQL content by semicolons and execute each statement
            const statements = sqlContent
                .split(';')
                .map(stmt => stmt.trim())
                .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));

            for (const statement of statements) {
                if (statement.toLowerCase().includes('create database') || 
                    statement.toLowerCase().includes('use ')) {
                    continue; // Skip database creation and use statements
                }
                
                try {
                    await connection.execute(statement);
                } catch (error) {
                    if (!error.message.includes('already exists')) {
                        console.warn(`Warning executing statement: ${error.message}`);
                    }
                }
            }
            
            console.log('✅ Database tables created successfully');
        } else {
            console.warn('⚠️  init.sql file not found, creating basic tables...');
            
            // Create basic tables if init.sql doesn't exist
            await connection.execute(`
                CREATE TABLE IF NOT EXISTS users (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    username VARCHAR(50) UNIQUE NOT NULL,
                    email VARCHAR(100) UNIQUE NOT NULL,
                    password VARCHAR(255) NOT NULL,
                    first_name VARCHAR(50) NOT NULL,
                    last_name VARCHAR(50) NOT NULL,
                    role ENUM('user', 'admin') DEFAULT 'user',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                )
            `);

            await connection.execute(`
                CREATE TABLE IF NOT EXISTS categories (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    name VARCHAR(100) NOT NULL,
                    description TEXT,
                    color VARCHAR(7) DEFAULT '#007bff',
                    user_id INT NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
                )
            `);

            await connection.execute(`
                CREATE TABLE IF NOT EXISTS tasks (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    title VARCHAR(200) NOT NULL,
                    description TEXT,
                    status ENUM('pending', 'in_progress', 'completed') DEFAULT 'pending',
                    priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
                    user_id INT NOT NULL,
                    category_id INT NULL,
                    due_date DATE,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
                )
            `);

            console.log('✅ Basic tables created');
        }

        // Test the connection with the backend configuration
        await connection.end();
        
        // Test with the actual backend configuration
        const { connectDB } = require('./backend/src/config/database');
        await connectDB();
        
        console.log('🎉 Database setup completed successfully!');
        console.log('');
        console.log('Next steps:');
        console.log('1. Start the backend: cd backend && npm start');
        console.log('2. Start the frontend: cd frontend && npm start');
        console.log('3. Open http://localhost:4200 in your browser');
        
    } catch (error) {
        console.error('❌ Database setup failed:', error.message);
        console.log('');
        console.log('Troubleshooting:');
        console.log('1. Make sure XAMPP MySQL is running');
        console.log('2. Check your database credentials in backend/.env');
        console.log('3. Try accessing phpMyAdmin at http://localhost/phpmyadmin');
        process.exit(1);
    }
}

// Run the setup
setupDatabase();
