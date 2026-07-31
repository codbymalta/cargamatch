const dispatcherService = require('../services/dispatcherService');

async function createDispatcher(req, res) {
    try {
        const newDispatcher = await dispatcherService.createDispatcher(req.body);

        res.status(201).json({
            message: 'Despachante cadastrado com sucesso',
            dispatcher: newDispatcher,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erro ao cadastrar despachante',
            error: error.message,
        });
    }
}

async function listDispatchers(req, res) {
    try {
        const dispatchers = await dispatcherService.listDispatchers();

        res.json(dispatchers);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erro ao listar despachantes',
            error: error.message,
        });
    }
}

module.exports = {
    createDispatcher,
    listDispatchers,
};