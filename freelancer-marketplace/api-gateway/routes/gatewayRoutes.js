const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const config = require('../config/gatewayConfig');

const router = express.Router();

// Proxy to User Service
router.use('/api/users', createProxyMiddleware({
    target: config.services.userService.url,
    changeOrigin: true,
    pathRewrite: { '^/api/users': '/api/users' }
}));

// Proxy to Gig Service
router.use('/api/gigs', createProxyMiddleware({
    target: config.services.gigService.url,
    changeOrigin: true,
    pathRewrite: { '^/api/gigs': '/api/gigs' }
}));

// Proxy to Order Service
router.use('/api/orders', createProxyMiddleware({
    target: config.services.orderService.url,
    changeOrigin: true,
    pathRewrite: { '^/api/orders': '/api/orders' }
}));

// Proxy to Notification Service
router.use('/api/notifications', createProxyMiddleware({
    target: config.services.notificationService.url,
    changeOrigin: true,
    pathRewrite: { '^/api/notifications': '/api/notifications' }
}));

module.exports = router;
