const interestService = require('../services/interestService');

async function createInterest(req, res) {
    try {
        const newInterest = await interestService.createInterest(req.body, req.user.id);

        res.status(201).json({
            message: 'Interesse registrado com sucesso',
            interest: newInterest,
        });
    } catch (error) {
        console.error(error);

        res.status(400).json({
            message: error.message,
        });
    }
}

async function listInterests(req, res) {
    try {
        const interests = await interestService.listInterests();

        res.json(interests);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erro ao listar interesses',
            error: error.message,
        });
    }
}

async function listInterestsByFreight(req, res) {
    try {
        const result = await interestService.listInterestsByFreight(req.params.id);

        res.json(result);
    } catch (error) {
        console.error(error);

        res.status(404).json({
            message: error.message,
        });
    }
}

module.exports = {
    createInterest,
    listInterests,
    listInterestsByFreight,
};