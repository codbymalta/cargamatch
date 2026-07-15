const express = require('express');

const { createFreight, listFreights } = require('../controllers/freightController');

const router = express.Router();

router.post('/', createFreight);
router.get('/', listFreights);

module.exports = router;
