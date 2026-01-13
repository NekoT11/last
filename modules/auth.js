import { Storage } from './storage.js';

// Storage.initTestData();

export function checkAuth() {
    if (Storage.getCurrentUser()) {
        window.location.href = 'dashboard.html';
    }
}

export function login() {
    const login = document.getElementById('login').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('message');
    
    const users = Storage.getUsers();
    const user = users.find(u => u.login === login && u.password === password);
    
    if (user) {
        Storage.setCurrentUser(user);
        message.textContent = 'Успешный вход!';
        message.style.color = 'green';
        
       
            window.location.href = 'dashboard.html';
       
    } else {
        message.textContent = 'Неверный логин или пароль';
        message.style.color = 'red';
    }
}