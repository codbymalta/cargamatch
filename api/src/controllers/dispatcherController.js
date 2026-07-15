const dispatchers = [];

function createDispatcher(req, res) {
    const newDispatcher = {
        id: dispatchers.length + 1,
        companyName: req.body.companyName,
        cnpj: req.body.cnpj,
        email: req.body.email,
        password: req.body.password,
        phone: req.body.phone,
    };

    dispatchers.push(newDispatcher);

    res.status(201).json({
        message: 'Despachante cadastrado com sucesso',
        dispatcher: newDispatcher,
    });
}

function listDispatchers(req, res) {
    res.json(dispatchers);
}

module.exports = {
    createDispatcher,
    listDispatchers,
    dispatchers,
};
