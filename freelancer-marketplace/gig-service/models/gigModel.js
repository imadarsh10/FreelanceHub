const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    userName: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

const gigSchema = new mongoose.Schema({
    freelancerId: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, 'Freelancer ID is required']
    },
    freelancerName: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: [true, 'Please add a gig title'],
        trim: true,
        maxlength: 100
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        maxlength: 2000
    },
    category: {
        type: String,
        required: [true, 'Please select a category'],
        enum: [
            'Web Development',
            'Mobile Development',
            'UI/UX Design',
            'Graphic Design',
            'Content Writing',
            'Digital Marketing',
            'Video Editing',
            'Data Entry',
            'SEO',
            'Other'
        ]
    },
    price: {
        type: Number,
        required: [true, 'Please add a price'],
        min: 5
    },
    deliveryTime: {
        type: Number,
        required: [true, 'Please add delivery time in days'],
        min: 1
    },
    images: [{
        type: String
    }],
    tags: [{
        type: String,
        trim: true
    }],
    reviews: [reviewSchema],
    averageRating: {
        type: Number,
        default: 0
    },
    totalOrders: {
        type: Number,
        default: 0
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Gig', gigSchema);
