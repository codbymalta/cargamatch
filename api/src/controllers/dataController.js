const {drivers} = require('./driverController');
const {dispatchers} = require ('./dispatcherController');
const {freights} = require ('./freightController');
const { interests } = require ('./interestController');

function listData(req, res) {
    res.json({
        drivers,
        dispatchers,
        freights,
        interests,
    });
}

module.exports = {
    listData,
};