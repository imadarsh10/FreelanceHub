const Gig = require('../models/gigModel');

// @desc    Create a new gig
// @route   POST /api/gigs
const createGig = async (req, res) => {
    try {
        const { title, description, category, price, deliveryTime, images, tags, freelancerId, freelancerName } = req.body;

        const gig = await Gig.create({
            freelancerId,
            freelancerName,
            title,
            description,
            category,
            price,
            deliveryTime,
            images: images || [],
            tags: tags || []
        });

        res.status(201).json(gig);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all gigs
// @route   GET /api/gigs
const getAllGigs = async (req, res) => {
    try {
        const { category, minPrice, maxPrice, search, sort } = req.query;
        let query = { isActive: true };

        // Filter by category
        if (category) {
            query.category = category;
        }

        // Filter by price range
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        // Search by title or description
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
                { tags: { $regex: search, $options: 'i' } }
            ];
        }

        let sortOption = { createdAt: -1 };
        if (sort === 'price_low') sortOption = { price: 1 };
        if (sort === 'price_high') sortOption = { price: -1 };
        if (sort === 'rating') sortOption = { averageRating: -1 };
        if (sort === 'popular') sortOption = { totalOrders: -1 };

        const gigs = await Gig.find(query).sort(sortOption);
        res.json(gigs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single gig by ID
// @route   GET /api/gigs/:id
const getGigById = async (req, res) => {
    try {
        const gig = await Gig.findById(req.params.id);
        if (gig) {
            res.json(gig);
        } else {
            res.status(404).json({ message: 'Gig not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get gigs by freelancer
// @route   GET /api/gigs/freelancer/:freelancerId
const getGigsByFreelancer = async (req, res) => {
    try {
        const gigs = await Gig.find({ freelancerId: req.params.freelancerId });
        res.json(gigs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a gig
// @route   PUT /api/gigs/:id
const updateGig = async (req, res) => {
    try {
        const gig = await Gig.findById(req.params.id);

        if (gig) {
            gig.title = req.body.title || gig.title;
            gig.description = req.body.description || gig.description;
            gig.category = req.body.category || gig.category;
            gig.price = req.body.price || gig.price;
            gig.deliveryTime = req.body.deliveryTime || gig.deliveryTime;
            gig.images = req.body.images || gig.images;
            gig.tags = req.body.tags || gig.tags;
            gig.isActive = req.body.isActive !== undefined ? req.body.isActive : gig.isActive;

            const updatedGig = await gig.save();
            res.json(updatedGig);
        } else {
            res.status(404).json({ message: 'Gig not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a gig
// @route   DELETE /api/gigs/:id
const deleteGig = async (req, res) => {
    try {
        const gig = await Gig.findById(req.params.id);
        if (gig) {
            await Gig.findByIdAndDelete(req.params.id);
            res.json({ message: 'Gig removed successfully' });
        } else {
            res.status(404).json({ message: 'Gig not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a review to a gig
// @route   POST /api/gigs/:id/reviews
const addReview = async (req, res) => {
    try {
        const { userId, userName, rating, comment } = req.body;
        const gig = await Gig.findById(req.params.id);

        if (gig) {
            // Check if user already reviewed
            const alreadyReviewed = gig.reviews.find(
                (r) => r.userId.toString() === userId
            );
            if (alreadyReviewed) {
                return res.status(400).json({ message: 'You have already reviewed this gig' });
            }

            const review = { userId, userName, rating: Number(rating), comment };
            gig.reviews.push(review);

            // Update average rating
            gig.averageRating = gig.reviews.reduce((acc, r) => acc + r.rating, 0) / gig.reviews.length;

            await gig.save();
            res.status(201).json({ message: 'Review added successfully' });
        } else {
            res.status(404).json({ message: 'Gig not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createGig,
    getAllGigs,
    getGigById,
    getGigsByFreelancer,
    updateGig,
    deleteGig,
    addReview
};
