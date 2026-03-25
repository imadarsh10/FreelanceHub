module.exports = {
    services: {
        userService: {
            url: process.env.USER_SERVICE_URL || 'http://localhost:5001',
            path: '/api/users'
        },
        gigService: {
            url: process.env.GIG_SERVICE_URL || 'http://localhost:5002',
            path: '/api/gigs'
        },
        orderService: {
            url: process.env.ORDER_SERVICE_URL || 'http://localhost:5003',
            path: '/api/orders'
        },
        notificationService: {
            url: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:5004',
            path: '/api/notifications'
        }
    }
};
