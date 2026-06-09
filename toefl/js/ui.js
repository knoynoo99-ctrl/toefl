import { state } from './state.js';

export function updateNavUI() {
    const navGuest = document.getElementById('nav-actions-guest');
    const navUser = document.getElementById('nav-actions-user');
    const greeting = document.querySelector('.user-greeting');
    
    if (state.isAuthenticated) {
        navGuest.classList.add('d-none');
        navUser.classList.remove('d-none');
        if (state.user) greeting.textContent = `Halo, ${state.user.name}!`;
    } else {
        navGuest.classList.remove('d-none');
        navUser.classList.add('d-none');
    }

    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.remove('mobile-active');
    navGuest.classList.remove('mobile-active');
    navUser.classList.remove('mobile-active');
}

export function toggleMobileMenu() {
    document.getElementById('nav-menu').classList.toggle('mobile-active');
    if (state.isAuthenticated) {
        document.getElementById('nav-actions-user').classList.toggle('mobile-active');
    } else {
        document.getElementById('nav-actions-guest').classList.toggle('mobile-active');
    }
}

export function showAlert(element, message, type) {
    element.textContent = message;
    element.className = `form-alert ${type}`;
    element.classList.remove('d-none');
    setTimeout(() => element.classList.add('d-none'), 3000);
}

export function updateStepper(hash) {
    const steps = document.querySelectorAll('.step');
    if (steps.length === 0) return;
    
    steps.forEach(step => step.classList.remove('active', 'completed'));
    
    let activeIndex = 0;
    if (hash === '#home') activeIndex = 0;
    else if (hash === '#dashboard') activeIndex = 1;
    else if (hash === '#instructions') activeIndex = 2;
    else if (hash === '#test') activeIndex = 3;
    else if (hash === '#results') activeIndex = 4;
    
    steps.forEach((step, index) => {
        if (index < activeIndex) step.classList.add('completed');
        if (index === activeIndex) step.classList.add('active');
    });
}

export function closeModal() {
    document.getElementById('modal-submit').classList.remove('active');
}
export function showToast(title, message, isSuccess = true) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;

    document.getElementById('toast-title').textContent = title;
    document.getElementById('toast-message').textContent = message;

    const icon = toast.querySelector('.toast-icon i');
    if (isSuccess) {
        toast.style.borderLeftColor = 'var(--c-success)';
        icon.className = 'fa-solid fa-circle-check';
        icon.style.color = 'var(--c-success)';
    } else {
        toast.style.borderLeftColor = 'var(--c-error)';
        icon.className = 'fa-solid fa-circle-exclamation';
        icon.style.color = 'var(--c-error)';
    }

    // Munculkan notifikasi
    toast.classList.add('show');

    // Sembunyikan otomatis setelah 4 detik
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// Fungsi untuk menutup notif secara manual (saat tombol X ditekan)
export function setupToastListener() {
    const btnClose = document.getElementById('btn-toast-close');
    if (btnClose) {
        btnClose.addEventListener('click', () => {
            document.getElementById('toast-notification').classList.remove('show');
        });
    }
}
export function updateDashboardStatus() {
    const statusText = document.getElementById('dash-status-text');
    const statusIcon = document.getElementById('dash-status-icon');
    
    if (!statusText || !statusIcon) return;

    if (state.latestScore !== null) {
        // Jika sudah ada nilai
        statusText.textContent = state.latestScore;
        statusText.style.fontSize = '2.5rem';
        statusText.style.color = 'var(--c-primary)';
        statusText.style.lineHeight = '1';
        statusText.style.marginTop = '0.5rem';
        
        // Ubah icon menjadi medali/penghargaan
        statusIcon.innerHTML = '<i class="fa-solid fa-award"></i>';
        statusIcon.style.color = 'var(--c-primary)';
    } else {
        // Jika belum ada nilai (reset)
        statusText.textContent = 'Belum ada tes';
        statusText.style.fontSize = 'inherit';
        statusText.style.color = 'inherit';
        statusText.style.marginTop = '0';
        
        statusIcon.innerHTML = '<i class="fa-solid fa-clipboard-question"></i>';
        statusIcon.style.color = 'var(--c-border)';
    }
}