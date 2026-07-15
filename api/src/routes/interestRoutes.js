const express = require('express');

const { createInterest, listInterests } = require('../controllers/interestController');

const router = express.Router();

router.post('/', createInterest);
router.get('/', listInterests);

module.exports = router;
