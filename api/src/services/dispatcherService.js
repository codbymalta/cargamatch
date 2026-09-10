const prisma = require ('../database/prismaClient');
const bcrypt = require('bcryptjs');

async function createDispatcher(data) {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newDispatcher = await prisma.dispatcher.create({
        data: {
            companyName: data.companyName,
            cnpj: data.cnpj,
            email: data.email,
            password: hashedPassword,
            phone: data.phone,
        },
        select: {
            id: true,
            companyName: true,
            cnpj: true,
            email: true,
            phone: true,
            createdAt: true,
            updatedAt: true,
        },
    });

    return newDispatcher;
}

async function listDispatchers() {
    const dispatchers = await prisma.dispatcher.findMany({
        select: {
            id: true,
            companyName: true,
            cnpj: true,
            email: true,
            phone: true,
            createdAt: true,
            updatedAt: true,
        },
    });

    return dispatchers;
}

module.exports = {
    createDispatcher,
    listDispatchers,
};