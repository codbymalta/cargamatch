const driverService = require('../services/driverService');

async function createDriver(req, res) {
    try {
        const newDriver = await driverService.createDriver(req.body);

        res.status(201).json({
            message: 'Motorista cadastrado com sucesso',
            driver: newDriver,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erro ao cadastrar motorista',
            error: error.message,
        });
    }
}

async function listDrivers(req, res) {
    try {
        const drivers = await driverService.listDrivers();

        res.json(drivers);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erro ao listar motoristas',
            error: error.message,
        });
    }
}

module.exports = {
    createDriver,
    listDrivers,
};