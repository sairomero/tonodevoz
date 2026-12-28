document.addEventListener('DOMContentLoaded', () => {
    let currentLang = localStorage.getItem('preferredLanguage') || 'en';

    const langButtons = document.querySelectorAll('.lang-btn');

    langButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
            localStorage.setItem('preferredLanguage', lang);
        });
    });

    function setLanguage(lang) {
        currentLang = lang;

        langButtons.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });

        document.querySelectorAll('[data-en][data-es]').forEach(element => {
            const translation = element.getAttribute(`data-${lang}`);
            if (element.tagName === 'OPTION') {
                element.textContent = translation;
            } else {
                element.innerHTML = translation;
            }
        });

        document.querySelectorAll('[data-wa-en][data-wa-es]').forEach(el => {
            el.href = el.getAttribute(`data-wa-${lang}`);
        });

        document.documentElement.lang = lang;
    }

    setLanguage(currentLang);

    // Wrap gallery images for hover scale clipping
    document.querySelectorAll('.brand-gallery img, .pt-img').forEach(img => {
        const wrap = document.createElement('div');
        wrap.className = 'img-wrap';
        // Move pt-img placement classes to wrapper so grid layout still works
        ['pt-img--1', 'pt-img--2', 'pt-img--3'].forEach(cls => {
            if (img.classList.contains(cls)) {
                wrap.classList.add(cls);
                img.classList.remove(cls);
            }
        });
        img.parentNode.insertBefore(wrap, img);
        wrap.appendChild(img);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Brand nav scroll spy
    const brandNavLinks = document.querySelectorAll('.brand-nav a');
    if (brandNavLinks.length) {
        const brandSections = Array.from(brandNavLinks).map(a => document.querySelector(a.getAttribute('href')));
        const onScroll = () => {
            const scrollY = window.scrollY + 120;
            let current = brandSections[0];
            brandSections.forEach(section => {
                if (section && section.offsetTop <= scrollY) current = section;
            });
            brandNavLinks.forEach(a => {
                a.classList.toggle('active', a.getAttribute('href') === '#' + current?.id);
            });
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // Fade-in on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.package-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

});
