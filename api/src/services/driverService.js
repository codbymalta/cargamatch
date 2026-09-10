const prisma = require('../database/prismaClient');
const bcrypt = require('bcryptjs');

async function createDriver(data) {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newDriver = await prisma.driver.create({
        data: {
            name: data.name,
            cnh: data.cnh,
            email: data.email,
            password: hashedPassword,
            city: data.city,
            truckType: data.truckType,
            capacity: Number(data.capacity),
        },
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
    });

    return newDriver;
}

async function listDrivers() {
    const drivers = await prisma.driver.findMany({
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
    });

    return drivers;
}

module.exports = {
    createDriver,
    listDrivers,
};