/* =========================================
   Meetra Landing — interactions
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* -----------------------------------------
       1. Navbar scroll state
       ----------------------------------------- */
    const navbar = document.querySelector('.navbar');
    const setNavState = () => {
        if (window.scrollY > 32) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    };
    setNavState();
    window.addEventListener('scroll', setNavState, { passive: true });

    /* -----------------------------------------
       2. Mobile nav toggle
       ----------------------------------------- */
    const navToggle = document.querySelector('.nav-toggle');
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            const open = navbar.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        // Close mobile nav after link click
        navbar.querySelectorAll('nav a').forEach(a => {
            a.addEventListener('click', () => {
                navbar.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* -----------------------------------------
       3. Smooth scroll for in-page anchors
       ----------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const id = this.getAttribute('href');
            if (!id || id === '#') return;
            const target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            const headerOffset = 76;
            const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

    /* -----------------------------------------
       4. Scroll-triggered fade-in
       ----------------------------------------- */
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fadeElements = document.querySelectorAll('.fade-in');

    if (prefersReduced) {
        fadeElements.forEach(el => el.classList.add('appear'));
    } else {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
        fadeElements.forEach(el => observer.observe(el));
    }

    /* -----------------------------------------
       5. KPI bar fill on enter
       ----------------------------------------- */
    const kpiCards = document.querySelectorAll('.kpi-card');
    if (kpiCards.length && !prefersReduced) {
        const kpiObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target.querySelector('.bar span');
                    if (bar) {
                        const target = bar.style.width;
                        bar.style.width = '0%';
                        // Force reflow so the transition runs
                        // eslint-disable-next-line no-unused-expressions
                        bar.offsetWidth;
                        bar.style.width = target;
                    }
                    kpiObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });
        kpiCards.forEach(c => kpiObserver.observe(c));
    }

    /* -----------------------------------------
       6. FAQ accordion — single-open behavior
       ----------------------------------------- */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.addEventListener('toggle', () => {
            if (item.open) {
                faqItems.forEach(other => {
                    if (other !== item && other.open) other.open = false;
                });
            }
        });
    });

    /* -----------------------------------------
       7. Phone slot interaction (gallery slot grid)
       ----------------------------------------- */
    document.querySelectorAll('.slot-grid').forEach(grid => {
        const cells = grid.querySelectorAll('.slot-cell:not(.full)');
        cells.forEach(cell => {
            cell.addEventListener('click', () => {
                cells.forEach(c => c.classList.remove('selected'));
                cell.classList.add('selected');
            });
        });
    });

    /* -----------------------------------------
       8. Subtle parallax on hero phone stack
       ----------------------------------------- */
    const phoneStack = document.querySelector('.phone-stack');
    if (phoneStack && !prefersReduced && window.matchMedia('(min-width: 921px)').matches) {
        const phoneBack = phoneStack.querySelector('.phone-back');
        const phoneFront = phoneStack.querySelector('.phone-front');
        phoneStack.addEventListener('mousemove', (e) => {
            const rect = phoneStack.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
            const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
            if (phoneBack) {
                phoneBack.style.transform = `rotate(${-4 + x * -3}deg) translate(${x * -6}px, ${y * -4}px)`;
            }
            if (phoneFront) {
                phoneFront.style.transform = `rotate(${3 + x * 2}deg) translate(${x * 8}px, ${y * 6}px)`;
            }
        });
        phoneStack.addEventListener('mouseleave', () => {
            if (phoneBack) phoneBack.style.transform = '';
            if (phoneFront) phoneFront.style.transform = '';
        });
    }

    /* -----------------------------------------
       9. Year stamp (keeps footer fresh automatically)
       ----------------------------------------- */
    const yearEls = document.querySelectorAll('[data-year]');
    const yr = new Date().getFullYear();
    yearEls.forEach(el => { el.textContent = yr; });
});
