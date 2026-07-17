const { drivers } = require('./driverController');
const { freights } = require('./freightController');

const interests = [];

function createInterest(req, res) {
    const freightId = Number(req.body.freightId);
    const driverId = Number(req.body.driverId);

    const freightExists = freights.find((freight) => {
        return freight.id === freightId;
    });

    if (!freightExists) {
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
}

function listInterests(req, res) {
    res.json(interests);
}

function listInterestsByFreight(req, res) {
    const freightId = Number(req.params.id);

    const freightExists = freights.find((freight) => {
        return freight.id === freightId;
    });

    if (!freightExists) {
        return res.status(404).json({
            message: 'Frete não encontrado',
        });
    }

    const freightInterests = interests.filter((interest) => {
        return interest.freightId === freightId;
    });

    const driversInterested = freightInterests.map((interest) => {
        const driver = drivers.find((driver) => {
            return driver.id === interest.driverId;
        });

        return {
            interestId: interest.id,
            createdAt: interest.createdAt,
            driver: driver,
        };
    });

    res.json({
        freight: freightExists,
        interests: driversInterested,
    });
}

module.exports = {
    createInterest,
    listInterests,
    listInterestsByFreight,
    interests,
};
