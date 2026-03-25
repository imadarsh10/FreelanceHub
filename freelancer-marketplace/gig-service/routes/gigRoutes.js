const express = require('express');
const router = express.Router();
const {
    createGig,
    getAllGigs,
    getGigById,
    getGigsByFreelancer,
    updateGig,
    deleteGig,
    addReview
} = require('../controller/gigController');

router.post('/', createGig);
router.get('/', getAllGigs);
router.get('/:id', getGigById);
router.get('/freelancer/:freelancerId', getGigsByFreelancer);
router.put('/:id', updateGig);
router.delete('/:id', deleteGig);
router.post('/:id/reviews', addReview);

module.exports = router;
