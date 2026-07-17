const express = require('express');
const driverRoutes = require('../src/routes/driverRoutes');
const dispatcherRoutes = require('../src/routes/dispatcherRoutes');
const authRoutes = require('../src/routes/authRoutes');
const freightRoutes = require('./routes/freightRoutes');
const interestRoutes = require('./routes/interestRoutes');
const dataRoutes = require('../src/routes/dataRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

const drivers = [];
const dispatchers = [];
const freights = [];
const interests = [];

app.get('/health', (req, res) => {
    res.json({
        message: 'Servidor CargaMatch rodando',
        status: 'OK',
    });
});

// API motorista

app.use('/drivers', driverRoutes);

// Api dispachante

app.use('/dispatchers', dispatcherRoutes);

// login
app.use('/auth', authRoutes);

// Fretes

app.use('/freights', freightRoutes);

// Api interesses

app.use('/interests', interestRoutes);

// Data

app.use('/data', dataRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
