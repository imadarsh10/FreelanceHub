const express = require('express');
const router = express.Router();
const {
    registerUser,
    loginUser,
    getUserProfile,
    updateUserProfile,
    getFreelancers
} = require('../controller/userController');

// Auth routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Profile routes
router.get('/profile/:id', getUserProfile);
router.put('/profile/:id', updateUserProfile);

// Freelancer routes
router.get('/freelancers', getFreelancers);

module.exports = router;
