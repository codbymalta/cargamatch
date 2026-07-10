const express = require('express');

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

app.get('/data', (req, res) => {
    res.json({
        drivers,
        dispatchers,
        freights,
        interests,
    });
});
//  Api drivers
app.post('/drivers', (req, res) => {
    console.log('POST /drivers recebido');
    console.log(req.body);
    const newDriver = {
        id: drivers.length + 1,
        name: req.body.name,
        cnh: req.body.cnh,
        email: req.body.email,
        password: req.body.password,
        city: req.body.city,
        truckType: req.body.truckType,
        capacity: req.body.capacity,
    };
    drivers.push(newDriver);

    res.status(201).json({
        message: 'Motorista cadastro com sucesso',
        driver: newDriver,
    });
});

app.get('/drivers', (req, res) => {
    res.json(drivers);
});

// Api dispachante

app.get('/dispatchers', (req, res) => {
    res.json(dispatchers);
});
app.post('/dispatchers', (req, res) => {
    console.log('POST /dispatchers recebido');
    console.log(req.body);

    const newDispatcher = {
        id: dispatchers.length + 1,
        companyName: req.body.companyName,
        cnpj: req.body.cnpj,
        email: req.body.email,
        password: req.body.password,
        phone: req.body.phone,
    };

    dispatchers.push(newDispatcher);

    console.log('Lista completa de dispatchers:', dispatchers);

    res.status(201).json({
        message: 'Despachante cadastrado com sucesso',
        dispatcher: newDispatcher,
        allDispatchers: dispatchers,
    });
});
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
