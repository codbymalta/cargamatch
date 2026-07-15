const drivers = [];

function createDriver(req, res) {
    const newDriver = {
        id: drivers.length + 1,
        name: req.body.name,
        cnh: req.body.cnh,
        email: req.body.email,
        password: req.body.password,
        city: req.body.city,
        truckType: req.body.truckType,
        capacity: req.body.capacity,
    };

    drivers.push(newDriver);

    res.status(201).json({
        message: 'Motorista cadastrado com sucesso',
        driver: newDriver,
    });
}

function listDrivers(req, res) {
    res.json(drivers);
}

module.exports = {
    createDriver,
    listDrivers,
    drivers,
};
