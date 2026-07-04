/*Resgatar elementos do html*/
const roleButtons = document.querySelectorAll('.btn-role');
/*Elementos do html*/
const loginForm = document.querySelector('#loginForm');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');

let selectedRole = 'motorista';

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

    const email = emailInput.value;
    const password = passwordInput.value;

    console.log('Email:', email);
    console.log('Senha:', password);
    console.log('Perfil:', selectedRole);
});
