const express = require('express');

const { createDispatcher, listDispatchers } = require('../controllers/dispatcherController');

const router = express.Router();

router.post('/', createDispatcher);
router.get('/', listDispatchers);

module.exports = router;
