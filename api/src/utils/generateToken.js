const jwt = require('jsonwebtoken');

function generateToken(user, role) {
    const token = jwt.sign(
  {
    id: user.id,
    email: user.email,
    role: role,
  },
  process.env.JWT_SECRET,
  {
    expiresIn: "1d",
  },
        process.env.JWT_SECRET,
        {
            expiresIn: '1d',
        }
    );

    return token;
}

module.exports = generateToken;