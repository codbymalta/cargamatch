/*Resgatar elementos do html*/
const roleButtons = document.querySelectorAll('.btn-role');
/*Elementos do html*/
const loginForm = document.querySelector('#loginForm');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');

let selectedRole = 'motorista';

/* Endpoint da api*/
const API_URL = 'https://6a4ad88aedfa6a2b5fd81bb6.mockapi.io/v1/users';

/*troca de visual entre motorista e despachante*/

roleButtons.forEach((button) => {
    button.addEventListener('click', () => {
        roleButtons.forEach((btn) => {
            btn.classList.remove('active');
        });

        button.classList.add('active');
        selectedRole = button.dataset.role;
    });
});

loginForm.addEventListener('submit', async (Event) => {
    Event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    //Mostra os resultados no console para teste//
    console.log('Email:', email);
    console.log('Senha:', password);
    console.log('Perfil:', selectedRole);

    const response = await fetch(API_URL);
    const users = await response.json();

    /*Verifica se o usuário existe no banco*/
    const foundUser = users.find((user) => {
        return user.email === email && user.password === password && user.role === selectedRole;
    });
    if (foundUser) {
        alert('Login bem-sucedido!');
    } else {
        alert('Email, senha ou perfil inválidos.');
    }
});
