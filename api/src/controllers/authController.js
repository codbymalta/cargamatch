const { drivers } = require('./driverController');
const { dispatchers } = require('./dispatcherController');

function login(req, res) {
    const { email, password, role } = req.body;

    let userFound;
    if (role === 'motorista') {
        userFound = drivers.find((driver) => {
            return driver.email === email && driver.password === password;
        });
    }

    if (role === 'despachante') {
        userFound = dispatchers.find((dispatcher) => {
            return dispatcher.email === email && dispatcher.password === password;
        });
    }

    if (!userFound) {
        return res.status(401).json({
            message: 'Email, senha ou perfil inválidos',
        });
    }

    res.json({
        message: 'Login realizado com sucesso',
        user: userFound,
        role: role,
    });
}

module.exports = {
    login,
};
