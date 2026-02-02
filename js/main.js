/* ═══════════════════════════════════════════════════════════
   PROMPTFORGE - Main JavaScript
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initHeader();
    initScrollReveal();
    initSmoothScroll();
    initMobileMenu();
    initMagneticButtons();
});

/* ─── Header Scroll Effect ─────────────────────────────────── */
function initHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add scrolled class
        header.classList.toggle('header--scrolled', currentScroll > 50);

        // Hide/show header on scroll (optional, currently disabled)
        // if (currentScroll > lastScroll && currentScroll > 100) {
        //   header.style.transform = 'translateY(-100%)';
        // } else {
        //   header.style.transform = 'translateY(0)';
        // }

        lastScroll = currentScroll;
    });
}

/* ─── Scroll Reveal Animation ──────────────────────────────── */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    if (!reveals.length) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal--visible');
                // Optional: unobserve after reveal
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    reveals.forEach(reveal => observer.observe(reveal));
}

/* ─── Smooth Scroll for Anchor Links ──────────────────────── */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                const targetPosition = target.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const nav = document.querySelector('.header__nav');
                nav?.classList.remove('header__nav--open');
            }
        });
    });
}

/* ─── Mobile Menu Toggle ───────────────────────────────────── */
function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.header__nav');

    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
        nav.classList.toggle('header__nav--open');
        toggle.classList.toggle('menu-toggle--active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!toggle.contains(e.target) && !nav.contains(e.target)) {
            nav.classList.remove('header__nav--open');
            toggle.classList.remove('menu-toggle--active');
        }
    });
}

/* ─── Magnetic Button Effect ───────────────────────────────── */
function initMagneticButtons() {
    const magneticElements = document.querySelectorAll('.magnetic');

    magneticElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            element.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = 'translate(0, 0)';
        });
    });
}

/* ─── Utility: Throttle ────────────────────────────────────── */
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/* ─── Utility: Debounce ────────────────────────────────────── */
function debounce(func, wait) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}
