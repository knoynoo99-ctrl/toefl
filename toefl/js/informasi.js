export function animateInfoSection() {
    if (typeof gsap !== 'undefined') {
        gsap.fromTo("#section-informasi .section-title, #section-informasi .info-subtitle", 
            { opacity: 0, y: -20 }, 
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" }
        );
        gsap.fromTo("#section-informasi .info-card", 
            { opacity: 0, y: 30 }, 
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "power2.out", delay: 0.2 }
        );
    }
}