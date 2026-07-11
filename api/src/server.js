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

// login
app.post('/login', (req, res) => {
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
});

// Fretes

app.get('/freights', (req, res) => {
    res.json(freights);
});

app.post('/freights', (req, res) => {
    const newFreight = {
        id: freights.length + 1,
        origin: req.body.origin,
        destination: req.body.destination,
        cargoType: req.body.cargoType,
        containerType: req.body.containerType,
        weight: req.body.weight,
        value: req.body.value,
        deadline: req.body.deadline,
        status: 'ABERTO',
        dispatcherId: req.body.dispatcherId,
    };

    freights.push(newFreight);

    res.status(201).json({
        message: 'Frete cadastrado com sucesso',
        freight: newFreight,
    });
});

// Api interesses

app.post('/interests', (req, res) => {
    const freightId = Number(req.body.freightId);
    const driverId = Number(req.body.driverId);

    const freightExicts = freights.find((freight) => {
        return freight.id === freightId;
    });

    if (!freightExicts) {
        return res.status(404).json({
            message: 'Frete não encontrado',
        });
    }

    const driverExists = drivers.find((driver) => {
        return driver.id === driverId;
    });

    if (!driverExists) {
        return res.status(404).json({
            message: 'Motorista não encontrado',
        });
    }

    const alreadyInterested = interests.find((interest) => {
        return interest.freightId === freightId && interest.driverId === driverId;
    });

    if (alreadyInterested) {
        return res.status(400).json({
            message: 'Motorista já demonstrou interesse neste frete',
        });
    }

    const newInterest = {
        id: interests.length + 1,
        freightId: freightId,
        driverId: driverId,
        createdAt: new Date().toISOString(),
    };

    interests.push(newInterest);

    res.status(201).json({
        message: 'Interesse registrado com sucesso',
        interest: newInterest,
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
