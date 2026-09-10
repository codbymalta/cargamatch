const freightService = require('../services/freightService');

async function createFreight(req, res) {
    try {
        const newFreight = await freightService.createFreight(req.body, req.user.id);

        res.status(201).json({
            message: 'Frete cadastrado com sucesso',
            freight: newFreight,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erro ao cadastrar frete',
            error: error.message,
        });
    }
}

async function listFreights(req, res) {
    try {
        const freights = await freightService.listFreights();

        res.json(freights);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erro ao listar fretes',
            error: error.message,
        });
    }
}

module.exports = {
    createFreight,
    listFreights,
};