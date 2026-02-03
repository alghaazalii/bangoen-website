// ============================================================
// BANGOEN DEKORATIF — MAIN SCRIPT
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

    // ---------- MOBILE MENU TOGGLE ----------
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu    = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
        });

        // Close menu when a link is clicked
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => navMenu.classList.remove('open'));
        });
    }

    // ---------- SMOOTH SCROLL ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // ---------- ACTIVE NAV HIGHLIGHT ----------
    const sections = [...document.querySelectorAll('section[id]')];
    const navLinks  = [...document.querySelectorAll('.nav-menu a[href^="#"]')];

    function updateActiveNav() {
        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    }
    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // ---------- SCROLL-IN (REVEAL) ANIMATIONS ----------
    const revealEls = document.querySelectorAll(
        '.feature, .blog-card, .service-column, .testimonial-card, .about-content'
    );

    // Add reveal class to target elements
    revealEls.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));

    // ---------- STAGGERED FEATURE REVEAL ----------
    const features = document.querySelectorAll('.feature');
    features.forEach((feat, i) => {
        feat.style.transitionDelay = `${i * 0.15}s`;
    });

    // ---------- BLOG CARDS STAGGER ----------
    const blogCards = document.querySelectorAll('.blog-card');
    blogCards.forEach((card, i) => {
        card.style.transitionDelay = `${i * 0.18}s`;
    });

    // ---------- SCROLL-TO-TOP BUTTON ----------
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.setAttribute('aria-label', 'Kembali ke atas');
    scrollBtn.style.cssText = [
        'position:fixed',
        'bottom:100px',
        'right:30px',
        'width:44px',
        'height:44px',
        'border-radius:50%',
        'border:none',
        'background:#8B1A1A',
        'color:#fff',
        'font-size:18px',
        'cursor:pointer',
        'display:none',
        'align-items:center',
        'justify-content:center',
        'box-shadow:0 3px 12px rgba(0,0,0,.25)',
        'z-index:998',
        'transition:opacity .3s, transform .3s',
        'opacity:.85'
    ].join(';');

    scrollBtn.addEventListener('mouseenter', () => { scrollBtn.style.opacity='1'; scrollBtn.style.transform='scale(1.1)'; });
    scrollBtn.addEventListener('mouseleave', () => { scrollBtn.style.opacity='.85'; scrollBtn.style.transform='scale(1)'; });
    scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
        scrollBtn.style.display = window.scrollY > 350 ? 'flex' : 'none';
    }, { passive: true });

    // ---------- HEADER SHADOW ON SCROLL ----------
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        header.style.boxShadow = window.scrollY > 10
            ? '0 2px 16px rgba(0,0,0,.13)'
            : '0 2px 8px rgba(0,0,0,.10)';
    }, { passive: true });

    // ---------- WHATSAPP BUTTONS — hover feedback ----------
    document.querySelectorAll('.btn-whatsapp').forEach(btn => {
        btn.addEventListener('mouseenter', () => btn.style.filter = 'brightness(1.08)');
        btn.addEventListener('mouseleave', () => btn.style.filter = 'brightness(1)');
    });

    // ---------- CONSOLE TAG ----------
    console.log(
        '%c Bangoen Dekoratif Website ',
        'background:#8B1A1A;color:#fff;padding:6px 14px;border-radius:4px;font-weight:700;'
    );
});
