const express = require ('express');

const {listData} = require ('../controllers/dataController');

const router = express.Router();

router.get('/', listData);

module.exports = router;