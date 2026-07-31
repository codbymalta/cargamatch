const prisma = require('../database/prismaClient');

async function createInterest(data, authenticatedDriverId) {
    const freightId = Number(data.freightId);
    const driverId = Number(authenticatedDriverId);

    const freightExists = await prisma.freight.findUnique({
        where: {
            id: freightId,
        },
    });

    if (!freightExists) {
        throw new Error(`Frete não encontrado. ID recebido: ${freightId}`);
    }

    const driverExists = await prisma.driver.findUnique({
        where: {
            id: driverId,
        },
    });

    if (!driverExists) {
        throw new Error(`Motorista não encontrado. ID recebido: ${driverId}`);
    }

    const alreadyInterested = await prisma.interest.findUnique({
        where: {
            freightId_driverId: {
                freightId: freightId,
                driverId: driverId,
            },
        },
    });

    if (alreadyInterested) {
        throw new Error('Motorista já demonstrou interesse neste frete');
    }

    const newInterest = await prisma.interest.create({
        data: {
            freightId: freightId,
            driverId: driverId,
        },
    });

    return newInterest;
}

async function listInterests() {
    const interests = await prisma.interest.findMany({
        include: {
            driver: {
                select: {
                    id: true,
                    name: true,
                    cnh: true,
                    email: true,
                    city: true,
                    truckType: true,
                    capacity: true,
                    createdAt: true,
                    updatedAt: true,
                },
            },
            freight: true,
        },
    });

    return interests;
}

async function listInterestsByFreight(freightId) {
    const id = Number(freightId);

    const freightExists = await prisma.freight.findUnique({
        where: {
            id: id,
        },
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

    if (!freightExists) {
        throw new Error('Frete não encontrado');
    }

    const interests = await prisma.interest.findMany({
        where: {
            freightId: id,
        },
        include: {
            driver: {
                select: {
                    id: true,
                    name: true,
                    cnh: true,
                    email: true,
                    city: true,
                    truckType: true,
                    capacity: true,
                    createdAt: true,
                    updatedAt: true,
                },
            },
        },
    });

    return {
        freight: freightExists,
        interests: interests,
    };
}

module.exports = {
    createInterest,
    listInterests,
    listInterestsByFreight,
};