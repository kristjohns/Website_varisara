/* ===================================================
   FOR VARISARA - Interactive Love Letter
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initFloatingHearts();
    initShootingStars();
    initParallax();
    initSmoothReveal();
});

/* ===== SCROLL ANIMATIONS ===== */
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const delay = entry.target.style.getPropertyValue('--delay') || '0s';
                const delayMs = parseFloat(delay) * 1000;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delayMs);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
        observer.observe(el);
    });
}

/* ===== FLOATING HEARTS ===== */
function initFloatingHearts() {
    const container = document.getElementById('hearts');
    if (!container) return;

    const hearts = ['\u2665', '\u2764', '\u2661', '\u2763'];

    function createHeart() {
        const heart = document.createElement('span');
        heart.classList.add('floating-heart');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 1.2 + 0.6) + 'rem';
        heart.style.animationDuration = (Math.random() * 8 + 10) + 's';
        heart.style.animationDelay = (Math.random() * 5) + 's';
        heart.style.opacity = 0;

        const colors = [
            'rgba(232, 160, 191, 0.4)',
            'rgba(196, 84, 122, 0.3)',
            'rgba(212, 165, 116, 0.35)',
            'rgba(245, 213, 224, 0.5)'
        ];
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];

        container.appendChild(heart);

        heart.addEventListener('animationend', () => {
            heart.remove();
        });
    }

    // Create initial batch
    for (let i = 0; i < 8; i++) {
        setTimeout(createHeart, i * 800);
    }

    // Continuously add hearts
    setInterval(createHeart, 3000);
}

/* ===== SHOOTING STARS ===== */
function initShootingStars() {
    const container = document.getElementById('stars');
    if (!container) return;

    function createStar() {
        const star = document.createElement('div');
        star.classList.add('shooting-star');

        star.style.top = Math.random() * 40 + '%';
        star.style.left = Math.random() * 60 + '%';
        star.style.width = (Math.random() * 60 + 40) + 'px';

        container.appendChild(star);

        star.addEventListener('animationend', () => {
            star.remove();
        });
    }

    // Random shooting stars
    setInterval(() => {
        if (Math.random() > 0.5) {
            createStar();
        }
    }, 4000);
}

/* ===== PARALLAX EFFECT ===== */
function initParallax() {
    const cinematicSections = document.querySelectorAll('.photo-cinematic-img');

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                cinematicSections.forEach((section) => {
                    const rect = section.parentElement.getBoundingClientRect();
                    const windowHeight = window.innerHeight;

                    if (rect.top < windowHeight && rect.bottom > 0) {
                        const scrollPercent = (windowHeight - rect.top) / (windowHeight + rect.height);
                        const translateY = (scrollPercent - 0.5) * 60;
                        section.style.transform = `translateY(${translateY}px) scale(1.1)`;
                    }
                });
                ticking = false;
            });
            ticking = true;
        }
    });
}

/* ===== SMOOTH REVEAL FOR HERO ===== */
function initSmoothReveal() {
    // Make hero elements visible immediately (they use CSS animations)
    const heroAnimated = document.querySelectorAll('.hero .animate-on-scroll');
    heroAnimated.forEach((el) => {
        el.classList.add('visible');
    });

    // Add a class to body when page is loaded for any CSS transitions
    document.body.classList.add('loaded');
}

/* ===== CURSOR TRAIL HEARTS (desktop only) ===== */
if (window.matchMedia('(pointer: fine)').matches) {
    let lastTrailTime = 0;

    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTrailTime < 200) return;
        lastTrailTime = now;

        // Only on certain sections
        const target = e.target.closest('.hero, .love-letter, .quote-section');
        if (!target) return;

        const trail = document.createElement('span');
        trail.textContent = '\u2665';
        trail.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            pointer-events: none;
            font-size: 0.8rem;
            color: rgba(232, 160, 191, 0.6);
            z-index: 9999;
            transition: all 1s ease;
            transform: translate(-50%, -50%);
        `;
        document.body.appendChild(trail);

        requestAnimationFrame(() => {
            trail.style.opacity = '0';
            trail.style.transform = `translate(-50%, -50%) translateY(-30px) scale(0.5)`;
        });

        setTimeout(() => trail.remove(), 1000);
    });
}
