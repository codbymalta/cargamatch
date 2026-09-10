const prisma = require('../database/prismaClient');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

async function login(data) {
    const { email, password, role } = data;

    let userFound = null;

    if (role === 'motorista') {
        userFound = await prisma.driver.findFirst({
            where: {
                email: email,
            },
        });
    }

    if (role === 'despachante') {
        userFound = await prisma.dispatcher.findFirst({
            where: {
                email: email,
            },
        });
    }

    if (!userFound) {
        throw new Error('Email, senha ou perfil inválidos');
    }

    const passwordIsValid = await bcrypt.compare(password, userFound.password);

    if (!passwordIsValid) {
        throw new Error('Email, senha ou perfil inválidos');
    }

    const token = generateToken(userFound, role);

    delete userFound.password;

    return {
        user: userFound,
        role: role,
        token: token,
    };
}

module.exports = {
    login,
};