import { state } from './state.js';
import { updateNavUI, updateStepper, updateDashboardStatus } from './ui.js';
import { startTimer, stopTimer, renderTestSection, renderResults } from './test.js';
import { animateInfoSection } from './informasi.js';
import { animateAlurSection } from './flow-section.js';

export function setupRouting() {
    window.addEventListener('hashchange', handleRoute);
}

export function handleRoute() {
    let hash = window.location.hash || '#home';

    const protectedRoutes = ['#dashboard', '#instructions', '#test', '#results'];

    if (protectedRoutes.includes(hash) && !state.isAuthenticated) {
        window.location.hash = '#login';
        return;
    }

    if (hash === '#login' || hash === '#register' || hash === '#forgot') {
        if (state.isAuthenticated) {
            window.location.hash = '#dashboard';
            return;
        }
    }

    document.querySelectorAll('.page-section').forEach(sec => {
        sec.classList.remove('active');
        sec.style.display = 'none';
    });

    const sectionMap = {
        '#home': 'section-home',
        '#login': 'section-login',
        '#register': 'section-register',
        '#forgot': 'section-forgot',
        '#dashboard': 'section-dashboard',
        '#instructions': 'section-instructions',
        '#test': 'section-test',
        '#results': 'section-results',
        '#informasi': 'section-informasi',
        '#alur': 'section-alur' // Menambahkan maping baru
    };

    const targetId = sectionMap[hash] || 'section-home';
    const targetEl = document.getElementById(targetId);
    
    if (targetEl) {
        targetEl.style.display = targetId === 'section-login' || targetId === 'section-register' || targetId === 'section-forgot' || targetId === 'section-instructions' ? 'flex' : 'block';
        setTimeout(() => targetEl.classList.add('active'), 10);
    }

    updateNavUI();
    updateStepper(hash);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (hash === '#test' && !state.timerInterval) {
        startTimer();
        renderTestSection();
    } else if (hash !== '#test') {
        stopTimer();
    }

    if (hash === '#results') {
        renderResults();
    }

    if (hash === '#informasi') {
        animateInfoSection();
    }

    if (hash === '#alur') {
        animateAlurSection(); // Memanggil animasi alur saat dibuka
    }
    if (hash === '#informasi') {
        animateInfoSection();
    }

    if (hash === '#alur') {
        animateAlurSection();
    }

    // Tambahkan block ini
    if (hash === '#dashboard') {
        updateDashboardStatus();
    }

}