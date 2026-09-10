const prisma = require('../database/prismaClient');

async function createFreight(data, dispatcherId) {
    const newFreight = await prisma.freight.create({
        data: {
            origin: data.origin,
            destination: data.destination,
            cargoType: data.cargoType,
            containerType: data.containerType,
            weight: Number(data.weight),
            value: Number(data.value),
            deadline: new Date(data.deadline),
            status: 'ABERTO',
            dispatcherId: Number(dispatcherId),
        },
    });

    return newFreight;
}

async function listFreights() {
    const freights = await prisma.freight.findMany({
        include: {
            dispatcher: {
                select: {
                    id: true,
                    companyName: true,
                    cnpj: true,
                    email: true,
                    phone: true,
                    createdAt: true,
                    updatedAt: true,
                },
            },
        },
    });

    return freights;
}

module.exports = {
    createFreight,
    listFreights,
};