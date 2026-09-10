const express = require('express');

const {
    createInterest,
    listInterests,
    listInterestsByFreight,
} = require('../controllers/interestController');

const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

const router = express.Router();

router.post(
    '/',
    authMiddleware,
    roleMiddleware('motorista'),
    createInterest
);

router.get('/', listInterests);
router.get('/freight/:id', listInterestsByFreight);

module.exports = router;