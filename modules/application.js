import { Storage } from './storage.js';

export function checkAuth() {
    const currentUser = Storage.getCurrentUser();
    if (!currentUser) {
        alert('Вы не авторизованы!');
        window.location.href = 'index.html';
    }
}

export function createApplication() {
    const carNumber = document.getElementById('carNumber').value;
    const description = document.getElementById('description').value;
    const message = document.getElementById('message');
    const currentUser = Storage.getCurrentUser();
    
    if (!currentUser) return;
    
    if (!carNumber || !description) {
        message.textContent = 'Заполните все поля!';
        message.style.color = 'red';
        return;
    }
    
    const newApplication = {
        id: Date.now(),
        userId: currentUser.id,
        carNumber: carNumber,
        violationDescription: description,
        status: 'новое',
        createdAt: new Date().toISOString()
    };
    
    Storage.addApplication(newApplication);
    
    message.textContent = 'Заявление успешно создано!';
    message.style.color = 'green';
    
    document.getElementById('carNumber').value = '';
    document.getElementById('description').value = '';
    
    // setTimeout(() => {
        window.location.href = 'dashboard.html';
    // }, 2000);
}