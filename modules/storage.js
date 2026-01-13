export const Storage = {
    getUsers() {
        return JSON.parse(localStorage.getItem('users') || '[]');
    },
    
    saveUsers(users) {
        localStorage.setItem('users', JSON.stringify(users));
    },
    
    getCurrentUser() {
        return JSON.parse(localStorage.getItem('currentUser') || 'null');
    },
    
    setCurrentUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    },
    
    clearCurrentUser() {
        localStorage.removeItem('currentUser');
    },
    
    getApplications() {
        return JSON.parse(localStorage.getItem('applications') || '[]');
    },
    
    saveApplications(applications) {
        localStorage.setItem('applications', JSON.stringify(applications));
    },
    
    addApplication(application) {
        const applications = this.getApplications();
        applications.push(application);
        this.saveApplications(applications);
    },
    
    getUserApplications(userId) {
        const applications = this.getApplications();
        return applications.filter(app => app.userId === userId);
    },
    
    
};