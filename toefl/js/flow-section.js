export function animateAlurSection() {
    if (typeof gsap !== 'undefined') {
        // Animasi untuk judul
        gsap.fromTo("#section-alur .section-title, #section-alur .alur-subtitle", 
            { opacity: 0, y: -20 }, 
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" }
        );
        
        // Animasi untuk setiap tahapan (timeline item) muncul berurutan
        gsap.fromTo(".timeline-item", 
            { opacity: 0, x: -50 }, 
            { opacity: 1, x: 0, duration: 0.6, stagger: 0.2, ease: "back.out(1.5)", delay: 0.2 }
        );
    }
}