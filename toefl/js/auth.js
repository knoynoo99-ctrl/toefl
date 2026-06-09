import { state } from './state.js';
import { showAlert } from './ui.js';

export function setupFormValidations() {
    document.getElementById('form-login').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const pass = document.getElementById('login-password').value;
        const alertEl = document.getElementById('alert-login');
        
        if (!email || !pass) {
            showAlert(alertEl, 'Email dan password harus diisi.', 'error');
            return;
        }
        
        state.isAuthenticated = true;
        state.user = { name: email.split('@')[0], email: email };
        document.getElementById('form-login').reset();
        window.location.hash = '#dashboard';
    });

    document.getElementById('form-register').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value;
        const email = document.getElementById('reg-email').value;
        const pass = document.getElementById('reg-password').value;
        const conf = document.getElementById('reg-confirm').value;
        const alertEl = document.getElementById('alert-register');
        
        if (!name || !email || !pass || !conf) {
            showAlert(alertEl, 'Semua field harus diisi.', 'error');
            return;
        }
        if (pass !== conf) {
            showAlert(alertEl, 'Konfirmasi password tidak cocok.', 'error');
            return;
        }
        
        showAlert(alertEl, 'Registrasi berhasil! Mengarahkan ke login...', 'success');
        setTimeout(() => {
            document.getElementById('form-register').reset();
            window.location.hash = '#login';
        }, 1500);
    });

    document.getElementById('form-forgot').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('forgot-email').value;
        const alertEl = document.getElementById('alert-forgot');
        
        if (!email) {
            showAlert(alertEl, 'Masukkan alamat email Anda.', 'error');
            return;
        }
        
        showAlert(alertEl, 'Link reset password telah dikirim.', 'success');
        setTimeout(() => document.getElementById('form-forgot').reset(), 2000);
    });
}

export function handleLogout() {
    state.isAuthenticated = false;
    state.user = null;
    window.location.hash = '#home';
}