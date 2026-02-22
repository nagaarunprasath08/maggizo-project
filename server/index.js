const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { getDB } = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic Route
app.get('/', (req, res) => {
    res.send('FoodiePartner API is running...');
});

// Register Restaurant
app.post('/api/restaurants', async (req, res) => {
    try {
        const { name, owner, email, phone, type, location, fssai, aadhar, ownerPhoto, restaurantPhoto } = req.body;

        if (!name || !email) {
            return res.status(400).json({ message: 'Restaurant name and email are required' });
        }

        const db = await getDB();

        // Generate a random Res ID
        const resId = `RES${Math.floor(1000 + Math.random() * 9000)}`;

        const query = `
            INSERT INTO restaurants (resId, name, owner, email, phone, type, location, image, fssai, aadhar, owner_photo, restaurant_photo)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const defaultImage = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop";

        console.log('Registering restaurant:', { name, email, resId });

        const [result] = await db.query(query, [
            resId, name, owner, email, phone, type, location, defaultImage,
            fssai, aadhar, ownerPhoto, restaurantPhoto
        ]);

        const restaurantId = result.insertId;
        console.log('Restaurant created with internal ID:', restaurantId);

        // Insert Default Categories
        const defaultCategories = [
            ['Starters', 'bg-orange-100 text-orange-600'],
            ['Desserts', 'bg-pink-100 text-pink-600'],
            ['Fast Food', 'bg-red-100 text-red-600'],
            ['Main Course', 'bg-blue-100 text-blue-600'],
            ['Beverages', 'bg-purple-100 text-purple-600']
        ];

        console.log('Seeding default categories...');
        for (const [catName, color] of defaultCategories) {
            await db.query(
                'INSERT INTO categories (restaurant_id, name, color, status) VALUES (?, ?, ?, "Active")',
                [restaurantId, catName, color]
            );
        }

        console.log('Registration complete.');
        res.status(201).json({
            message: 'Restaurant registered successfully with default categories',
            restaurantId: restaurantId,
            resId: resId
        });
    } catch (err) {
        console.error('Registration error:', err.message);
        res.status(500).json({ message: err.message });
    }
});

// Get All Restaurants
app.get('/api/restaurants', async (req, res) => {
    try {
        const db = await getDB();
        const [rows] = await db.query('SELECT * FROM restaurants ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        console.error('Fetch error:', err.message);
        res.status(500).json({ message: 'Failed to fetch restaurants', error: err.message });
    }
});

// Approve Restaurant
app.put('/api/restaurants/:id/approve', async (req, res) => {
    try {
        const { id } = req.params;
        const db = await getDB();

        await db.query('UPDATE restaurants SET approval_status = "approved", status = TRUE WHERE id = ?', [id]);

        res.json({ message: 'Restaurant approved successfully' });
    } catch (err) {
        console.error('Approval error:', err.message);
        res.status(500).json({ message: 'Failed to approve restaurant', error: err.message });
    }
});

// Reject Restaurant
app.put('/api/restaurants/:id/reject', async (req, res) => {
    try {
        const { id } = req.params;
        const db = await getDB();

        await db.query('UPDATE restaurants SET approval_status = "rejected", status = FALSE WHERE id = ?', [id]);

        res.json({ message: 'Restaurant rejected successfully' });
    } catch (err) {
        console.error('Rejection error:', err.message);
        res.status(500).json({ message: 'Failed to reject restaurant', error: err.message });
    }
});

// Check Restaurant Status
app.get('/api/restaurants/status/:email', async (req, res) => {
    try {
        const { email } = req.params;
        const db = await getDB();

        const [rows] = await db.query('SELECT * FROM restaurants WHERE email = ?', [email]);

        if (rows.length === 0) {
            return res.status(404).json({ message: 'No application found with this email' });
        }

        res.json(rows[0]);
    } catch (err) {
        console.error('Status check error:', err.message);
        res.status(500).json({ message: 'Failed to check status', error: err.message });
    }
});

// Delete Restaurant
app.delete('/api/restaurants/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const db = await getDB();
        await db.query('DELETE FROM restaurants WHERE id = ?', [id]);
        res.json({ message: 'Restaurant deleted successfully' });
    } catch (err) {
        console.error('Delete error:', err.message);
        res.status(500).json({ message: 'Failed to delete restaurant', error: err.message });
    }
});

// Toggle Restaurant Status (Active/Inactive)
app.put('/api/restaurants/:id/toggle-status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const db = await getDB();
        await db.query('UPDATE restaurants SET status = ? WHERE id = ?', [status, id]);
        res.json({ message: 'Status updated successfully' });
    } catch (err) {
        console.error('Toggle status error:', err.message);
        res.status(500).json({ message: 'Failed to update status', error: err.message });
    }
});

// --- Category Routes ---

// Get all categories for a restaurant with item count (only approved items)
app.get('/api/categories/:restaurant_id', async (req, res) => {
    try {
        let { restaurant_id } = req.params;
        const db = await getDB();

        // Resolve the numeric ID
        let [rows] = await db.query(
            'SELECT id FROM restaurants WHERE id = ? OR resId = ? OR email = ?',
            [restaurant_id, restaurant_id, restaurant_id]
        );

        // Fallback: If not found and looks like a ResID, try stripping dashes
        if (rows.length === 0 && typeof restaurant_id === 'string' && restaurant_id.includes('-')) {
            const strippedId = restaurant_id.replace(/-/g, '');
            const [retryRows] = await db.query('SELECT id FROM restaurants WHERE resId = ?', [strippedId]);
            rows = retryRows;
        }

        if (rows.length === 0) {
            return res.json([]); // Return empty if restaurant not found
        }

        const finalId = rows[0].id;

        const query = `
            SELECT c.*, COUNT(p.id) as items 
            FROM categories c 
            LEFT JOIN products p ON c.name = p.category 
                AND c.restaurant_id = p.restaurant_id 
                AND (p.approval_status = 'approved' OR p.approval_status IS NULL)
            WHERE c.restaurant_id = ? 
            GROUP BY c.id 
            ORDER BY c.created_at DESC
        `;
        const [catRows] = await db.query(query, [finalId]);
        res.json(catRows);
    } catch (err) {
        console.error('Fetch categories error:', err.message);
        res.status(500).json({ message: 'Failed to fetch categories', error: err.message });
    }
});

// Create a new category
app.post('/api/categories', async (req, res) => {
    try {
        let { restaurant_id, name, color, status } = req.body;
        console.log('Incoming category save request. Identity:', restaurant_id);

        const db = await getDB();

        // 1. Resolve the internal numeric ID no matter what was sent
        let finalId = null;

        // Try searching by ID (number), resId (string), or Email (string)
        let [rows] = await db.query(
            'SELECT id FROM restaurants WHERE id = ? OR resId = ? OR email = ?',
            [restaurant_id, restaurant_id, restaurant_id]
        );

        // Fallback: If not found and looks like a ResID, try stripping dashes
        if (rows.length === 0 && typeof restaurant_id === 'string' && restaurant_id.includes('-')) {
            const strippedId = restaurant_id.replace(/-/g, '');
            console.log('Retrying with stripped ID:', strippedId);
            const [retryRows] = await db.query('SELECT id FROM restaurants WHERE resId = ?', [strippedId]);
            rows = retryRows;
        }

        if (rows.length > 0) {
            finalId = rows[0].id;
        } else {
            console.error('Restaurant not found for identity:', restaurant_id);
            return res.status(400).json({
                message: 'Your session is invalid or the restaurant no longer exists. Please logout and login again.'
            });
        }

        console.log('Final resolved Restaurant numeric ID:', finalId);

        const [result] = await db.query(
            'INSERT INTO categories (restaurant_id, name, color, status) VALUES (?, ?, ?, ?)',
            [finalId, name, color || 'bg-orange-100 text-orange-600', status || 'Active']
        );

        res.status(201).json({
            message: 'Category created successfully',
            id: result.insertId
        });
    } catch (err) {
        console.error('Create category implementation error:', err.message);
        res.status(500).json({ message: 'Database error: ' + err.message });
    }
});

// Delete a category
app.delete('/api/categories/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const db = await getDB();
        await db.query('DELETE FROM categories WHERE id = ?', [id]);
        res.json({ message: 'Category deleted successfully' });
    } catch (err) {
        console.error('Delete category error:', err.message);
        res.status(500).json({ message: 'Failed to delete category', error: err.message });
    }
});

// --- Product Routes ---

// Add a new product (defaults to pending)
app.post('/api/products', async (req, res) => {
    try {
        const { restaurant_id, name, description, price, category, image } = req.body;
        const db = await getDB();
        const [result] = await db.query(
            'INSERT INTO products (restaurant_id, name, description, price, category, image, approval_status) VALUES (?, ?, ?, ?, ?, ?, "pending")',
            [restaurant_id, name, description, price, category, image]
        );
        res.status(201).json({ message: 'Product submitted for approval', id: result.insertId });
    } catch (err) {
        console.error('Add product error:', err.message);
        res.status(500).json({ message: 'Failed to add product', error: err.message });
    }
});

// Get products by status (for admin)
app.get('/api/admin/products/status/:status', async (req, res) => {
    try {
        const { status } = req.params;
        const db = await getDB();
        const query = `
            SELECT p.*, r.name as restaurant_name 
            FROM products p
            JOIN restaurants r ON p.restaurant_id = r.id
            WHERE p.approval_status = ?
            ORDER BY p.created_at DESC
        `;
        const [rows] = await db.query(query, [status]);
        res.json(rows);
    } catch (err) {
        console.error(`Fetch ${status} products error:`, err.message);
        res.status(500).json({ message: `Failed to fetch ${status} products`, error: err.message });
    }
});

// Approve a product
app.put('/api/admin/products/:id/approve', async (req, res) => {
    try {
        const { id } = req.params;
        const db = await getDB();
        await db.query('UPDATE products SET approval_status = "approved" WHERE id = ?', [id]);
        res.json({ message: 'Product approved successfully' });
    } catch (err) {
        console.error('Product approval error:', err.message);
        res.status(500).json({ message: 'Failed to approve product', error: err.message });
    }
});

// Reject a product
app.put('/api/admin/products/:id/reject', async (req, res) => {
    try {
        const { id } = req.params;
        const db = await getDB();
        await db.query('UPDATE products SET approval_status = "rejected" WHERE id = ?', [id]);
        res.json({ message: 'Product rejected successfully' });
    } catch (err) {
        console.error('Product rejection error:', err.message);
        res.status(500).json({ message: 'Failed to reject product', error: err.message });
    }
});

// Test DB Connection Route

// Initialize DB and start server
const startServer = async () => {
    try {
        // Force initialization on startup
        await getDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start server:', err.message);
    }
};

startServer();
