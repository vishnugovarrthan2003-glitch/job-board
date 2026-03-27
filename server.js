const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const jobRoutes = require('./routes/jobs');
const applicationRoutes = require('./routes/applications');
const adminRoutes = require('./routes/admin');
const pool = require('./db');

const path = require('path');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve Frontend static files
app.use(express.static(__dirname));

// Initialize Database connection on start
app.listen(process.env.PORT || 5000, async () => {
    try {
        const connection = await pool.getConnection();
        console.log('Database connected successfully.');
        connection.release();
    } catch (err) {
        console.error('Database connection failed:', err.message);
    }
    console.log(`Server is running on port ${process.env.PORT || 5000}`);
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => res.send('Job Board Backend Active'));
