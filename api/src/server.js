const express = require('express');

const driverRoutes = require('./routes/driverRoutes');
const dispatcherRoutes = require('./routes/dispatcherRoutes');
const authRoutes = require('./routes/authRoutes');
const freightRoutes = require('./routes/freightRoutes');
const interestRoutes = require('./routes/interestRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/health', (req, res) => {
    res.json({
        message: 'Servidor CargaMatch rodando',
        status: 'OK',
    });
});

app.use('/drivers', driverRoutes);
app.use('/dispatchers', dispatcherRoutes);
app.use('/auth', authRoutes);
app.use('/freights', freightRoutes);
app.use('/interests', interestRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});