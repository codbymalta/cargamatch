const prisma =require ('../database/prismaClient');

async function createDriver(req, res) {
    try {
        const newDriver = await prisma.driver.create({
            data: {
                name: req.body.name,
                cnh: req.body.cnh,
                email: req.body.email,
                password: req.body.password,
                city: req.body.city,
                truckType: req.body.truckType,
                capacity: req.body.capacity,
            },
        });

        res.status(201).json({
            message: 'Motorista cadastrado com sucesso',
            driver: newDriver,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erro ao cadastrar motorista',
        });
    }
}


async function listDrivers(req, res) {
    try {
        const drivers = await prisma.driver.findMany();

        res.json(drivers);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erro ao listar motoristas',
        });
    }
}

module.exports = {
    createDriver,
    listDrivers,

};
