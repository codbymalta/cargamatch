const authService = require('../services/authService');

async function login(req, res) {
    try {
        const result = await authService.login(req.body);

        res.json({
            message: 'Login realizado com sucesso',
            user: result.user,
            role: result.role,
            token: result.token,
        });
    } catch (error) {
        console.error(error);

        res.status(401).json({
            message: error.message,
        });
    }
}

module.exports = {
    login,
};