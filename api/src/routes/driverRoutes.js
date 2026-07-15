const express = require('express');

const { createDriver, listDrivers } = require('../controllers/driverController');

const router = express.Router();

router.post('/', createDriver);
router.get('/', listDrivers);

module.exports = router;
