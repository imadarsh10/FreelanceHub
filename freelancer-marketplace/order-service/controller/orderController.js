const Order = require('../models/orderModel');
const axios = require('axios');

// Helper to send notification
const sendNotification = async (notificationData) => {
    try {
        await axios.post(`${process.env.NOTIFICATION_SERVICE_URL}/api/notifications`, notificationData);
    } catch (error) {
        console.error('Failed to send notification:', error.message);
    }
};

// @desc    Create a new order
// @route   POST /api/orders
const createOrder = async (req, res) => {
    try {
        const { gigId, gigTitle, clientId, clientName, freelancerId, freelancerName, totalAmount, requirements, deliveryDate, milestones } = req.body;

        const order = await Order.create({
            gigId,
            gigTitle,
            clientId,
            clientName,
            freelancerId,
            freelancerName,
            totalAmount,
            requirements,
            deliveryDate,
            milestones: milestones || []
        });

        // Send notification to freelancer
        await sendNotification({
            userId: freelancerId,
            type: 'new_order',
            title: 'New Order Received',
            message: `You have a new order for "${gigTitle}" from ${clientName}`,
            orderId: order._id
        });

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all orders for a user (client or freelancer)
// @route   GET /api/orders/user/:userId
const getOrdersByUser = async (req, res) => {
    try {
        const { role } = req.query;
        let query = {};

        if (role === 'client') {
            query.clientId = req.params.userId;
        } else {
            query.freelancerId = req.params.userId;
        }

        const orders = await Order.find(query).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single order by ID
// @route   GET /api/orders/:id
const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (order) {
            res.json(order);
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.id);

        if (order) {
            order.status = status;

            if (status === 'delivered') {
                order.deliveredAt = new Date();
            }
            if (status === 'completed') {
                order.completedAt = new Date();
            }

            const updatedOrder = await order.save();

            // Send notification based on status change
            let notifUserId = status === 'delivered' ? order.clientId : order.freelancerId;
            let notifMessage = '';

            switch (status) {
                case 'accepted':
                    notifMessage = `Your order "${order.gigTitle}" has been accepted`;
                    break;
                case 'in_progress':
                    notifMessage = `Work has started on your order "${order.gigTitle}"`;
                    break;
                case 'delivered':
                    notifMessage = `Your order "${order.gigTitle}" has been delivered`;
                    break;
                case 'completed':
                    notifMessage = `Order "${order.gigTitle}" has been marked as completed`;
                    break;
                case 'cancelled':
                    notifMessage = `Order "${order.gigTitle}" has been cancelled`;
                    break;
            }

            await sendNotification({
                userId: notifUserId,
                type: 'order_update',
                title: 'Order Update',
                message: notifMessage,
                orderId: order._id
            });

            res.json(updatedOrder);
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update milestone status
// @route   PUT /api/orders/:id/milestones/:milestoneId
const updateMilestone = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (order) {
            const milestone = order.milestones.id(req.params.milestoneId);
            if (milestone) {
                milestone.status = req.body.status || milestone.status;
                await order.save();
                res.json(order);
            } else {
                res.status(404).json({ message: 'Milestone not found' });
            }
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createOrder,
    getOrdersByUser,
    getOrderById,
    updateOrderStatus,
    updateMilestone
};
