const prisma = require ('../database/prismaClient');

async function createDispatcher(req, res) {
    const newDispatcher = await prisma.dispatcher.create({
       data: {
        companyName: req.body.companyName,
        cnpj: req.body.cnpj,
        email: req.body.email,
        password: req.body.password,
        phone: req.body.phone,
       },
    });

    

    res.status(201).json({
        message: 'Despachante cadastrado com sucesso',
        dispatcher: newDispatcher,
    });
}

async function listDispatchers(req, res) {
    try {
        const dispatchers = await prisma.dispatcher.findMany();

        res.json(dispatchers);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erro ao listar despachantes',
        });
    }
}

module.exports = {
    createDispatcher,
    listDispatchers,
    
};
