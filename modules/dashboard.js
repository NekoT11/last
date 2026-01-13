import { Storage } from './storage.js';

export function initDashboard() {
    const currentUser = Storage.getCurrentUser();
    if (!currentUser) {
        alert('Вы не авторизованы!');
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('userName').textContent = currentUser.fullname;
}

export function loadApplications() {
    const currentUser = Storage.getCurrentUser();
    if (!currentUser) return;
    
    const applications = Storage.getUserApplications(currentUser.id);
    const listElement = document.getElementById('applicationsList');
    
    if (applications.length === 0) {
        listElement.innerHTML = '<p>У вас нет заявлений</p>';
    } else {
        let html = '';
        applications.forEach(app => {
            const date = new Date(app.createdAt);
            const formattedDate = `${date.getDate()}.${date.getMonth()+1}.${date.getFullYear()}`;
            
            html += `
                <div style="border: 1px solid #ccc; padding: 10px; margin: 10px 0;">
                    <div><strong>№${app.id}</strong> (${formattedDate})</div>
                    <div>Авто: ${app.carNumber}</div>
                    <div>Описание: ${app.violationDescription}</div>
                    <div>Статус: ${app.status}</div>
                </div>
            `;
        });
        
        listElement.innerHTML = html;
    }
}

export function logout() {
    Storage.clearCurrentUser();
    window.location.href = 'index.html';
}