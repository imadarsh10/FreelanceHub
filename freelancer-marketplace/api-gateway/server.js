const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const gatewayRoutes = require('./routes/gatewayRoutes');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
// app.use(express.json()); // Removed to allow smooth proxying of POST requests

// Gateway Routes (proxy to microservices)
app.use('/', gatewayRoutes);

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'API Gateway is running',
        port: process.env.PORT,
        services: {
            userService: process.env.USER_SERVICE_URL,
            gigService: process.env.GIG_SERVICE_URL,
            orderService: process.env.ORDER_SERVICE_URL,
            notificationService: process.env.NOTIFICATION_SERVICE_URL
        }
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
    console.log(`Proxying requests to microservices...`);
});
