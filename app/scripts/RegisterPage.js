//Criação das variáveis
const roleButtons = document.querySelectorAll('.btn-role');

const driverRegisterForm = document.querySelector('#driverRegisterForm');
const dispatcherRegisterForm = document.querySelector('#dispatcherRegisterForm');

const progressText = document.getElementById('progressText');
const progressFill = document.querySelector('.progress-fill');

//URL para fazer ligação com backend
const API_URL = 'http://localhost:3000';

//Cria variável de seleção
let selectedRole = 'motorista';

function getActiveForm() {
    if (selectedRole === 'motorista') {
        return driverRegisterForm;
    }

    return dispatcherRegisterForm;
}

function updateProgressBar() {
    const activeForm = getActiveForm();
    const formFields = activeForm.querySelectorAll('input, select');

    const totalFields = formFields.length;
    let filledFields = 0;

    formFields.forEach((field) => {
        if (field.value.trim() !== '' && field.checkValidity()) {
            filledFields++;
        }
    });

    const percentage = Math.round((filledFields / totalFields) * 100);

    progressText.innerText = `${percentage}%`;
    progressFill.style.width = `${percentage}%`;
}

roleButtons.forEach((button) => {
    button.addEventListener('click', () => {
        roleButtons.forEach((btn) => {
            btn.classList.remove('active');
        });

        button.classList.add('active');

        selectedRole = button.dataset.role;

        if (selectedRole === 'motorista') {
            driverRegisterForm.classList.add('active');
            dispatcherRegisterForm.classList.remove('active');
        }

        if (selectedRole === 'despachante') {
            dispatcherRegisterForm.classList.add('active');
            driverRegisterForm.classList.remove('active');
        }

        updateProgressBar();
    });
});

driverRegisterForm.addEventListener('input', updateProgressBar);
dispatcherRegisterForm.addEventListener('input', updateProgressBar);

driverRegisterForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.querySelector('#driverName').value.trim();
    const email = document.querySelector('#driverEmail').value.trim();
    const cnh = document.querySelector('#driverCnh').value.trim();
    const city = document.querySelector('#driverCity').value;
    const truckType = document.querySelector('#driverTruckType').value.trim();
    const capacity = document.querySelector('#driverCapacity').value;
    const password = document.querySelector('#driverPassword').value.trim();
    const confirmPassword = document.querySelector('#driverConfirmPassword').value.trim();

    if (password !== confirmPassword) {
        alert('Erro: as senhas precisam ser idênticas.');
        return;
    }

    const newDriver = {
        name: name,
        email: email,
        password: password,
        city: city,
        cnh: cnh,
        truckType: truckType,
        capacity: capacity,
    };

    try {
        const submitBtn = driverRegisterForm.querySelector('.btn-login');

        submitBtn.disabled = true;
        submitBtn.innerText = 'ENVIANDO REGISTRO...';

        const response = await fetch(`${API_URL}/drivers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newDriver),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error('Erro ao cadastrar motorista.');
        }

        alert(`Motorista cadastrado com sucesso: ${data.driver.name}`);

        driverRegisterForm.reset();
        updateProgressBar();
    } catch (error) {
        console.error(error);
        alert('Erro ao cadastrar motorista.');
    } finally {
        const submitBtn = driverRegisterForm.querySelector('.btn-login');

        submitBtn.disabled = false;
        submitBtn.innerText = 'ENVIAR REGISTRO';
    }
});

dispatcherRegisterForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const companyName = document.querySelector('#dispatcherCompanyName').value.trim();
    const cnpj = document.querySelector('#dispatcherCnpj').value.trim();
    const email = document.querySelector('#dispatcherEmail').value.trim();
    const phone = document.querySelector('#dispatcherPhone').value.trim();
    const password = document.querySelector('#dispatcherPassword').value.trim();
    const confirmPassword = document.querySelector('#dispatcherConfirmPassword').value.trim();

    if (password !== confirmPassword) {
        alert('Erro: as senhas precisam ser idênticas.');
        return;
    }

    const newDispatcher = {
        companyName: companyName,
        cnpj: cnpj,
        email: email,
        password: password,
        phone: phone,
    };

    try {
        const submitBtn = dispatcherRegisterForm.querySelector('.btn-login');

        submitBtn.disabled = true;
        submitBtn.innerText = 'ENVIANDO REGISTRO...';

        const response = await fetch(`${API_URL}/dispatchers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newDispatcher),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error('Erro ao cadastrar despachante.');
        }

        alert(`Despachante cadastrado com sucesso: ${data.dispatcher.companyName}`);

        dispatcherRegisterForm.reset();
        updateProgressBar();
    } catch (error) {
        console.error(error);
        alert('Erro ao cadastrar despachante.');
    } finally {
        const submitBtn = dispatcherRegisterForm.querySelector('.btn-login');

        submitBtn.disabled = false;
        submitBtn.innerText = 'ENVIAR REGISTRO';
    }
});

updateProgressBar();
