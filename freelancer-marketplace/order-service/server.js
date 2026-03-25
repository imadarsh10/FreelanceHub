const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/orders', require('./routes/orderRoutes'));

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'Order Service is running', port: process.env.PORT });
});

const PORT = process.env.PORT || 5003;
app.listen(PORT, () => {
    console.log(`Order Service running on port ${PORT}`);
});
