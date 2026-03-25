const mongoose = require('mongoose');

const milestoneSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    amount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'in_progress', 'completed', 'approved'],
        default: 'pending'
    },
    dueDate: {
        type: Date
    }
}, {
    timestamps: true
});

const orderSchema = new mongoose.Schema({
    gigId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    gigTitle: {
        type: String,
        required: true
    },
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    clientName: {
        type: String,
        required: true
    },
    freelancerId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    freelancerName: {
        type: String,
        required: true
    },
    totalAmount: {
        type: Number,
        required: true
    },
    requirements: {
        type: String,
        required: [true, 'Please describe your requirements']
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'in_progress', 'delivered', 'completed', 'cancelled'],
        default: 'pending'
    },
    milestones: [milestoneSchema],
    deliveryDate: {
        type: Date,
        required: true
    },
    deliveredAt: {
        type: Date
    },
    completedAt: {
        type: Date
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);
