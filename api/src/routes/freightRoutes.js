const express = require('express');

const {
    createFreight,
    listFreights,
} = require('../controllers/freightController');

const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

const router = express.Router();

router.post(
    '/',
    authMiddleware,
    roleMiddleware('despachante'),
    createFreight
);

router.get('/', listFreights);

module.exports = router;