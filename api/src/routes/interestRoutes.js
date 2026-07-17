const express = require('express');

const { createInterest, listInterests,listInterestsByFreight} = require('../controllers/interestController');

const router = express.Router();

router.post('/', createInterest);
router.get('/', listInterests);
router.get('/freight/:id', listInterestsByFreight);

module.exports = router;
