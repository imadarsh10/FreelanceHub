const express = require('express');
const router = express.Router();
const {
    createOrder,
    getOrdersByUser,
    getOrderById,
    updateOrderStatus,
    updateMilestone
} = require('../controller/orderController');

router.post('/', createOrder);
router.get('/user/:userId', getOrdersByUser);
router.get('/:id', getOrderById);
router.put('/:id/status', updateOrderStatus);
router.put('/:id/milestones/:milestoneId', updateMilestone);

module.exports = router;
