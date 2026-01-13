import { Storage } from './storage.js';

export function checkAuth() {
    if (Storage.getCurrentUser()) {
        window.location.href = 'dashboard.html';
    }
}

export function register() {
    const fullname = document.getElementById('fullname').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const login = document.getElementById('login').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('message');
    
    const users = Storage.getUsers();
    
    if (users.find(u => u.login === login)) {
        message.textContent = 'Логин занят';
        message.style.color = 'red';
        return;
    }
    
    const newUser = {
        id: Date.now(),
        fullname: fullname,
        phone: phone,
        email: email,
        login: login,
        password: password
    };
    
    users.push(newUser);
    Storage.saveUsers(users);
    Storage.setCurrentUser(newUser);
    
    message.textContent = 'Регистрация успешна!';
    message.style.color = 'green';
    
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1000);
}