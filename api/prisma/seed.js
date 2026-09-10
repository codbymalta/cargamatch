const { PrismaClient } = require ('@prisma/client');

const prisma = new PrismaClient;
const bcrypt = require("bcryptjs");

async function main() {
    // limpa os dados antigos 

    await prisma.interest.deleteMany();
    await prisma.freight.deleteMany();
    await prisma.driver.deleteMany();
    await prisma.dispatcher.deleteMany();
    const hashedPassword = await bcrypt.hash("123456", 10);

    // cria um motorista

    const driver = await prisma.driver.create({
       data: {
            name: 'Anderson',
            cnh: '12345678900',
            email: 'motorista@teste.com',
            password: hashedPassword,
            city: 'Rio Grande',
            truckType: 'Truck',
            capacity: 12000,
        },
    })

    // cria despachante

    const dispatcher = await prisma.dispatcher.create({
        data: {
            companyName: 'Empresa Teste',
            cnpj: '00.000.000/0001-00',
            email: 'despachante@teste.com',
            ppassword: hashedPassword,
            phone: '(53) 99999-9999',
        },
    });

    // cria um frete ligado ao despachante

    const freight = await prisma.freight.create({
          data: {
            origin: 'Rio Grande',
            destination: 'Porto Alegre',
            cargoType: 'Carga geral',
            containerType: '40 pés',
            weight: 20000,
            value: 2500,
            deadline: new Date('2026-07-20'),
            status: 'ABERTO',
            dispatcherId: dispatcher.id,
        },

    })

    // cria um interesse ligado ao motorista e ao frete

    await prisma.interest.create({
        data: {
            freightId: freight.id,
            driverId: driver.id,

        },  
    });

    console.log('Seed executado com sucesso');

    
}

main()
    .catch((error)=>{
        console.error('Erro ao executar seed', error);
        process.exit(1);
    })
    .finally(async()=> {
        await prisma.$disconnect();
    });