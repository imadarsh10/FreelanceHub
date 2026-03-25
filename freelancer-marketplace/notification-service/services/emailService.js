const nodemailer = require('nodemailer');
const config = require('../config/notificationConfig');

// Create transporter
const transporter = nodemailer.createTransport({
    host: config.email.host,
    port: config.email.port,
    secure: config.email.secure,
    auth: config.email.auth
});

// Send email notification
const sendEmail = async (to, subject, htmlContent) => {
    try {
        const mailOptions = {
            from: `"Freelancer Marketplace" <${config.email.auth.user}>`,
            to,
            subject,
            html: htmlContent
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent:', info.messageId);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error('Email send failed:', error.message);
        return { success: false, error: error.message };
    }
};

// Email template for order notifications
const getOrderEmailTemplate = (title, message, orderId) => {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 20px auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
            .header { background: linear-gradient(135deg, #6366f1, #8b5cf6); padding: 30px; text-align: center; color: white; }
            .header h1 { margin: 0; font-size: 24px; }
            .content { padding: 30px; color: #333; }
            .content h2 { color: #6366f1; }
            .content p { line-height: 1.6; font-size: 16px; }
            .order-id { background: #f0f0ff; padding: 10px 15px; border-radius: 8px; font-family: monospace; color: #6366f1; }
            .footer { text-align: center; padding: 20px; background: #f9f9f9; color: #888; font-size: 12px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🚀 Freelancer Marketplace</h1>
            </div>
            <div class="content">
                <h2>${title}</h2>
                <p>${message}</p>
                ${orderId ? `<p>Order ID: <span class="order-id">${orderId}</span></p>` : ''}
            </div>
            <div class="footer">
                <p>&copy; 2024 Freelancer Marketplace. All rights reserved.</p>
            </div>
        </div>
    </body>
    </html>
    `;
};

module.exports = {
    sendEmail,
    getOrderEmailTemplate
};
