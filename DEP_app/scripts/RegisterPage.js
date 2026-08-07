const API_URL = 'https://6a4d4484e1cf82a4a17e4561.mockapi.io/api/v1';

const roleButtons = document.querySelectorAll('.btn-role');
const driverRegisterForm = document.querySelector('#driverRegisterForm');
const dispatcherRegisterForm = document.querySelector('#dispatcherRegisterForm');
const progressText = document.getElementById('progressText');
const progressFill = document.querySelector('.progress-fill');

let selectedRole = 'motorista';

function getActiveForm() {
    return selectedRole === 'motorista' ? driverRegisterForm : dispatcherRegisterForm;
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

    const percentage = totalFields > 0 ? Math.round((filledFields / totalFields) * 100) : 0;

    progressText.innerText = `${percentage}%`;
    progressFill.style.width = `${percentage}%`;
}

roleButtons.forEach((button) => {
    button.addEventListener('click', () => {
        roleButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        selectedRole = button.dataset.role;

        if (selectedRole === 'motorista') {
            driverRegisterForm.classList.add('active');
            dispatcherRegisterForm.classList.remove('active');
        } else {
            dispatcherRegisterForm.classList.add('active');
            driverRegisterForm.classList.remove('active');
        }

        updateProgressBar();
    });
});

driverRegisterForm.addEventListener('input', updateProgressBar);
dispatcherRegisterForm.addEventListener('input', updateProgressBar);

async function submitRegistration(form, endpoint, payload, successField) {
    const submitBtn = form.querySelector('.btn-login');

    try {
        submitBtn.disabled = true;
        submitBtn.innerText = 'ENVIANDO REGISTRO...';

        const response = await fetch(`${API_URL}/${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error(`Erro ao salvar no endpoint /${endpoint}`);
        }

        const data = await response.json();

        alert(`Cadastrado com sucesso: ${data[successField]}`);

        form.reset();
        updateProgressBar();
    } catch (error) {
        console.error(error);
        alert('Erro ao realizar o cadastro.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerText = 'ENVIAR REGISTRO';
    }
}

driverRegisterForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const password = document.querySelector('#driverPassword').value.trim();
    const confirmPassword = document.querySelector('#driverConfirmPassword').value.trim();

    if (password !== confirmPassword) {
        alert('Erro: as senhas precisam ser idênticas.');
        return;
    }

    const newDriver = {
        name: document.querySelector('#driverName').value.trim(),
        email: document.querySelector('#driverEmail').value.trim(),
        password: password,
        city: document.querySelector('#driverCity').value,
        cnh: document.querySelector('#driverCnh').value.trim(),
        truckType: document.querySelector('#driverTruckType').value.trim(),
        capacity: document.querySelector('#driverCapacity').value,
    };

    submitRegistration(driverRegisterForm, 'drivers', newDriver, 'name');
});

dispatcherRegisterForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const password = document.querySelector('#dispatcherPassword').value.trim();
    const confirmPassword = document.querySelector('#dispatcherConfirmPassword').value.trim();

    if (password !== confirmPassword) {
        alert('Erro: as senhas precisam ser idênticas.');
        return;
    }

    const newDispatcher = {
        companyName: document.querySelector('#dispatcherCompanyName').value.trim(),
        cnpj: document.querySelector('#dispatcherCnpj').value.trim(),
        email: document.querySelector('#dispatcherEmail').value.trim(),
        password: password,
        phone: document.querySelector('#dispatcherPhone').value.trim(),
    };

    submitRegistration(dispatcherRegisterForm, 'dispatchers', newDispatcher, 'companyName');
});

updateProgressBar();
