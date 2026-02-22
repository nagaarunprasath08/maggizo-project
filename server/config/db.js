const mysql = require('mysql2/promise');
require('dotenv').config();

const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

const initDB = async () => {
    try {
        // First connection without database name to create the database if not exists
        const connection = await mysql.createConnection({
            host: DB_HOST,
            user: DB_USER,
            password: DB_PASSWORD
        });

        console.log(`Checking for database: ${DB_NAME}...`);
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
        await connection.end();

        // Create the pool with the database selected
        const pool = mysql.createPool({
            host: DB_HOST,
            user: DB_USER,
            password: DB_PASSWORD,
            database: DB_NAME,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });

        console.log(`Successfully connected to MySQL database: ${DB_NAME}`);

        // Initialize tables
        await createTables(pool);

        return pool;
    } catch (err) {
        console.error('Database initialization failed:', err.message);
        process.exit(1);
    }
};

const createTables = async (pool) => {
    try {
        console.log('Initializing database tables...');

        const restaurantTableQuery = `
            CREATE TABLE IF NOT EXISTS restaurants (
                id INT AUTO_INCREMENT PRIMARY KEY,
                resId VARCHAR(20) UNIQUE NOT NULL,
                name VARCHAR(255) NOT NULL,
                owner VARCHAR(255),
                email VARCHAR(100),
                phone VARCHAR(20),
                type VARCHAR(50),
                location VARCHAR(255),
                status BOOLEAN DEFAULT FALSE,
                approval_status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
                rating DECIMAL(2,1) DEFAULT 5.0,
                reviews INT DEFAULT 0,
                image VARCHAR(500),
                fssai VARCHAR(500),
                aadhar VARCHAR(500),
                owner_photo VARCHAR(500),
                restaurant_photo VARCHAR(500),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;

        await pool.query(restaurantTableQuery);

        // Ensure approval_status column exists (for existing tables)
        try {
            await pool.query("ALTER TABLE restaurants ADD COLUMN approval_status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending'");
        } catch (err) { }
        try { await pool.query("ALTER TABLE restaurants ADD COLUMN image VARCHAR(500)"); } catch (e) { }
        try { await pool.query("ALTER TABLE restaurants ADD COLUMN fssai VARCHAR(500)"); } catch (e) { }
        try { await pool.query("ALTER TABLE restaurants ADD COLUMN aadhar VARCHAR(500)"); } catch (e) { }
        try { await pool.query("ALTER TABLE restaurants ADD COLUMN owner_photo VARCHAR(500)"); } catch (e) { }
        try { await pool.query("ALTER TABLE restaurants ADD COLUMN restaurant_photo VARCHAR(500)"); } catch (e) { }

        const productTableQuery = `
            CREATE TABLE IF NOT EXISTS products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                restaurant_id INT,
                name VARCHAR(255) NOT NULL,
                description TEXT,
                price DECIMAL(10,2) NOT NULL,
                category VARCHAR(50),
                image VARCHAR(500),
                approval_status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
                is_available BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
            );
        `;

        // Migration for existing products table
        try {
            await pool.query("ALTER TABLE products ADD COLUMN approval_status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending'");
        } catch (err) { }

        await pool.query(productTableQuery);

        const categoryTableQuery = `
            CREATE TABLE IF NOT EXISTS categories (
                id INT AUTO_INCREMENT PRIMARY KEY,
                restaurant_id INT,
                name VARCHAR(255) NOT NULL,
                status ENUM('Active', 'Inactive') DEFAULT 'Active',
                color VARCHAR(100),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
            );
        `;

        await pool.query(categoryTableQuery);

        // Backwards compatibility migrations for categories
        try {
            await pool.query("ALTER TABLE categories ADD COLUMN status ENUM('Active', 'Inactive') DEFAULT 'Active'");
        } catch (err) { }
        try {
            await pool.query("ALTER TABLE categories ADD COLUMN color VARCHAR(100)");
        } catch (err) { }

        console.log('Tables initialized successfully.');
    } catch (err) {
        console.error('Error creating tables:', err.message);
    }
};

// We will export a generic object that will be populated once initialized
let dbPool = null;

const getDB = async () => {
    if (!dbPool) {
        dbPool = await initDB();
    }
    return dbPool;
};

module.exports = { getDB };
