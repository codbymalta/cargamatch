const freights = [];

function createFreight(req, res) {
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
}

function listFreights(req, res) {
    res.json(freights);
}

module.exports = {
    createFreight,
    listFreights,
    freights,
};
