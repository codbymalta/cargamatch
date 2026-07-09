const roleButtons = document.querySelectorAll('.btn-role');
let selectedRole = 'motorista';

const API_URL = 'https://6a4d4484e1cf82a4a17e4561.mockapi.io/api/v1/users/users';

roleButtons.forEach((button) => {
    button.addEventListener('click', () => {
        roleButtons.forEach((btn) => {
            btn.classList.remove('active');
        });
        button.classList.add('active');
        selectedRole = button.dataset.role;
    });
});

const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const city = document.getElementById('city').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        alert('Erro: As senhas precisam ser idênticas!');
        return;
    }

    const userData = {
        name: name,
        email: email,
        city: city || 'Não informada',
        role: selectedRole,
    };

    try {
        const submitBtn = registerForm.querySelector('.btn-login');
        submitBtn.disabled = true;
        submitBtn.innerText = 'ENVIANDO REGISTRO...';

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });

        if (response.ok) {
            const data = await response.json();
            alert(`Registro efetuado com sucesso para o operador: ${data.name}`);
            registerForm.reset();
        } else {
            throw new Error('Falha de comunicação com o servidor.');
        }
    } catch (error) {
        console.error('Erro de conexão com a API:', error);
        alert('Houve um erro técnico ao registrar os dados. Verifique a conexão.');
    } finally {
        const submitBtn = registerForm.querySelector('.btn-login');
        submitBtn.disabled = false;
        submitBtn.innerText = 'ENVIAR REGISTRO';
    }
});

//função para aumento de porcentagem
const progressText = document.getElementById('progressText');
const progressFill = document.querySelector('.progress-fill');
const formInputs = registerForm.querySelectorAll('input, select');

function updateProgress() {
    const totalFields = formInputs.length;
    let filledFields = 0;

    formInputs.forEach((input) => {
        if (input.value.trim() !== '' && input.checkValidity()) {
            filledFields++;
        }
    });

    const percentage = Math.round((filledFields / totalFields) * 100);

    progressText.innerText = `${percentage}%`;
    if (progressFill) {
        progressFill.style.width = `${percentage}%`;
    }
}

registerForm.addEventListener('input', updateProgress);

registerForm.addEventListener('reset', () => {
    setTimeout(updateProgress, 10);
});
