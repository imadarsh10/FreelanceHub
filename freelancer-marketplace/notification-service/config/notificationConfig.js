module.exports = {
    email: {
        host: process.env.EMAIL_HOST || 'smtp.gmail.com',
        port: process.env.EMAIL_PORT || 587,
        secure: false,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    },
    notificationTypes: {
        NEW_ORDER: 'new_order',
        ORDER_UPDATE: 'order_update',
        NEW_REVIEW: 'new_review',
        DEADLINE_REMINDER: 'deadline_reminder',
        WELCOME: 'welcome'
    }
};
