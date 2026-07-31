function roleMiddleware(allowedRole) {
    return function (req, res, next) {
        if (!req.user) {
            return res.status(401).json({
                message: 'Usuário não autenticado',
            });
        }

        if (req.user.role !== allowedRole) {
            return res.status(403).json({
                message: 'Acesso negado para este tipo de usuário',
            });
        }

        next();
    };
}

module.exports = roleMiddleware;