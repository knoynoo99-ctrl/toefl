import { state, testData } from './state.js';
import { setupRouting, handleRoute } from './router.js';
import { setupFormValidations, handleLogout } from './auth.js';
import { toggleMobileMenu, closeModal, showToast, setupToastListener } from './ui.js';
import { renderTestSection } from './test.js';

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    setupRouting();
    setupEventListeners();
    setupToastListener();
    setupFormValidations();
    handleRoute();
}

function setupEventListeners() {
    document.getElementById('nav-logo').addEventListener('click', () => window.location.hash = '#home');

    document.getElementById('btn-nav-login').addEventListener('click', () => window.location.hash = '#login');
    document.getElementById('btn-nav-register').addEventListener('click', () => window.location.hash = '#register');
    document.getElementById('btn-nav-logout').addEventListener('click', handleLogout);

    document.getElementById('btn-hero-start').addEventListener('click', () => window.location.hash = state.isAuthenticated ? '#instructions' : '#login');
    document.getElementById('btn-hero-flow').addEventListener('click', () => window.location.hash = '#alur');

    document.getElementById('hamburger-btn').addEventListener('click', toggleMobileMenu);

    document.getElementById('link-to-forgot').addEventListener('click', () => window.location.hash = '#forgot');
    document.getElementById('link-to-register').addEventListener('click', () => window.location.hash = '#register');
    document.getElementById('link-reg-to-login').addEventListener('click', () => window.location.hash = '#login');
    document.getElementById('link-forgot-to-login').addEventListener('click', () => window.location.hash = '#login');

    document.getElementById('btn-dash-start').addEventListener('click', () => {
        document.getElementById('modal-checkout').classList.add('active');
    });

    document.getElementById('btn-checkout-cancel').addEventListener('click', () => {
        document.getElementById('modal-checkout').classList.remove('active');
    });

    document.getElementById('btn-checkout-pay').addEventListener('click', async function() {
        const btn = this;
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Memproses...';
        btn.disabled = true;

        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            const snapToken = "ISI_DENGAN_TOKEN_DARI_BACKEND_ANDA"; 

            window.snap.pay(snapToken, {
                onSuccess: function(result) {
                    document.getElementById('modal-checkout').classList.remove('active');
                    window.location.hash = '#instructions'; 
                },
                onPending: function(result) {
                    document.getElementById('modal-checkout').classList.remove('active');
                    showToast("Menunggu", "Selesaikan pembayaran Anda.", false);
                },
                onError: function(result) {
                    showToast("Gagal", "Pembayaran gagal diproses.", false);
                },
                onClose: function() {
                    showToast("Batal", "Anda menutup popup tanpa menyelesaikan pembayaran.", false);
                }
            });
        } catch (error) {
            showToast("Error", "Terjadi kesalahan sistem.", false);
        } finally {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    });

    document.getElementById('btn-inst-back').addEventListener('click', () => window.location.hash = '#dashboard');
    document.getElementById('btn-inst-start').addEventListener('click', () => {
        state.currentSectionIndex = 0;
        state.answers = {};
        state.timeRemaining = 3600;
        window.location.hash = '#test';
    });

    document.getElementById('btn-test-prev').addEventListener('click', () => {
        if (state.currentSectionIndex > 0) {
            state.currentSectionIndex--;
            renderTestSection();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    document.getElementById('btn-test-next').addEventListener('click', () => {
        if (state.currentSectionIndex < testData.length - 1) {
            state.currentSectionIndex++;
            renderTestSection();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            document.getElementById('modal-submit').classList.add('active');
        }
    });

    document.getElementById('btn-modal-cancel').addEventListener('click', closeModal);
    document.getElementById('btn-modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-submit').addEventListener('click', (e) => {
        if (e.target === document.getElementById('modal-submit')) closeModal();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    document.getElementById('btn-modal-confirm').addEventListener('click', () => {
        closeModal();
        window.location.hash = '#results';
    });

    document.getElementById('btn-result-home').addEventListener('click', () => window.location.hash = '#dashboard');
    document.getElementById('btn-result-retake').addEventListener('click', () => window.location.hash = '#instructions');

    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const icon = this.querySelector('i');
            if (input.type === 'password') {
                input.type = 'text';
                icon.className = 'fa-regular fa-eye-slash';
            } else {
                input.type = 'password';
                icon.className = 'fa-regular fa-eye';
            }
        });
    });

    const btnDownload = document.getElementById('btn-result-download');
    if (btnDownload) {
        btnDownload.addEventListener('click', () => {
            showToast(
                'Sertifikat Diproses', 
                'Sertifikat hasil tes Anda sedang dipersiapkan dan akan segera diunduh dalam bentuk PDF.'
            );
        });
    }
    // === POPUP GAMBAR ALUR TES ===
    const modalImage = document.getElementById('modal-image');
    document.querySelectorAll('.timeline-item').forEach((item, index) => {
        item.style.cursor = 'pointer'; 
        item.addEventListener('mouseenter', () => item.style.opacity = '0.8');
        item.addEventListener('mouseleave', () => item.style.opacity = '1');
        item.addEventListener('click', () => {
            const title = item.querySelector('h3').textContent;
            const desc = item.querySelector('p').textContent;
            document.getElementById('modal-image-title').textContent = title;
            document.getElementById('modal-image-desc').textContent = desc;
            const imgElement = document.getElementById('modal-image-src');
            imgElement.src = `https://placehold.co/600x400/FF5366/FFF?text=Langkah+${index + 1}`;
            modalImage.classList.add('active');
        });
    });
    document.getElementById('btn-modal-image-close')?.addEventListener('click', () => {
        modalImage.classList.remove('active');
    });
    modalImage?.addEventListener('click', (e) => {
        if (e.target === modalImage) modalImage.classList.remove('active');
    });
    const infoModalData = {
        duration: {
            title: "Estimasi Waktu Pengerjaan",
            icon: "fa-regular fa-clock",
            desc: "Tes dirancang agar dapat diselesaikan dalam rentang waktu 45 hingga 60 menit. Waktu akan berjalan secara otomatis dan terintegrasi di layar Anda. Kami merekomendasikan Anda untuk berada di lingkungan yang tenang agar fokus tetap terjaga selama sesi berlangsung.",
            img: "https://placehold.co/600x300/FF5366/FFF?text=Timer+Interaktif+Realtime"
        },
        sections: {
            title: "Struktur 3 Bagian Evaluasi",
            icon: "fa-solid fa-layer-group",
            desc: "Ujian terbagi menjadi 3 evaluasi komprehensif: 1) Reading Comprehension untuk mengukur pemahaman teks literatur, 2) Listening Comprehension yang dilengkapi player audio interaktif, dan 3) Structure & Written Expression untuk menguji akurasi tata bahasa.",
            img: "https://placehold.co/600x300/FF5366/FFF?text=Visualisasi+Modul+Evaluasi"
        },
        results: {
            title: "Hasil & Analisis Instan",
            icon: "fa-solid fa-chart-line",
            desc: "Mesin penilaian otomatis kami langsung memproses jawaban Anda tanpa waktu tunggu. Segera setelah menekan tombol submit, Anda akan menerima rincian skor per bagian, skor kumulatif, serta lencana rekomendasi level belajar.",
            img: "https://placehold.co/600x300/FF5366/FFF?text=Dashboard+Analitik+Skor"
        }
    };

    const modalInfoDetail = document.getElementById('modal-info-detail');
    
    document.querySelectorAll('.btn-info-trigger').forEach(btn => {
        btn.addEventListener('click', function() {
            const infoKey = this.getAttribute('data-info');
            const data = infoModalData[infoKey];
            
            if(data) {
                document.getElementById('info-modal-title').textContent = data.title;
                document.getElementById('info-modal-desc').textContent = data.desc;
                document.getElementById('info-modal-img').src = data.img;
                document.getElementById('info-modal-icon').innerHTML = `<i class="${data.icon}"></i>`;
                
                modalInfoDetail.classList.add('active');
            }
        });
    });

    const closeInfoModal = () => modalInfoDetail.classList.remove('active');
    
    document.getElementById('btn-info-modal-close')?.addEventListener('click', closeInfoModal);
    document.getElementById('btn-info-modal-x')?.addEventListener('click', closeInfoModal);
    
    modalInfoDetail?.addEventListener('click', (e) => {
        if (e.target === modalInfoDetail) closeInfoModal();
    });
    const btnPricingBuy = document.getElementById('btn-pricing-buy');
    if (btnPricingBuy) {
        btnPricingBuy.addEventListener('click', () => {
            if (!state.isAuthenticated) {
                // Arahkan user untuk mendaftar terlebih dahulu
                showToast("Akses Terbatas", "Silakan buat akun terlebih dahulu untuk mengamankan harga promo ini.", false);
                window.location.hash = '#register';
            } else {
                // Jika sudah punya akun, langsung arahkan ke Modal Midtrans
                document.getElementById('modal-checkout').classList.add('active');
            }
        });
    }
}