// Language Toggle Functionality
document.addEventListener('DOMContentLoaded', () => {
    console.log('Script loaded');

    // Get current language from localStorage or default to 'en'
    let currentLang = localStorage.getItem('preferredLanguage') || 'en';

    // Add click handlers to language buttons
    const langButtons = document.querySelectorAll('.lang-btn');
    console.log('Found buttons:', langButtons.length);

    langButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = btn.getAttribute('data-lang');
            console.log('Clicked:', lang);
            setLanguage(lang);
            localStorage.setItem('preferredLanguage', lang);
        });
    });

    function setLanguage(lang) {
        currentLang = lang;
        console.log('Setting language to:', lang);

        // Update button states
        langButtons.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update all translatable elements
        const translatableElements = document.querySelectorAll('[data-en][data-es]');
        console.log('Found translatable elements:', translatableElements.length);

        translatableElements.forEach(element => {
            const translation = element.getAttribute(`data-${lang}`);

            // Handle different element types
            if (element.tagName === 'INPUT' && element.type === 'text') {
                element.placeholder = translation;
            } else if (element.tagName === 'INPUT' && element.type === 'email') {
                // Keep placeholder as email format
            } else if (element.tagName === 'OPTION') {
                element.textContent = translation;
            } else {
                // Allow HTML in translations (for <strong> tags etc.)
                element.innerHTML = translation;
            }
        });

        // Update WhatsApp links based on language
        document.querySelectorAll('[data-wa-en][data-wa-es]').forEach(el => {
            el.href = el.getAttribute(`data-wa-${lang}`);
        });

        // Update HTML lang attribute
        document.documentElement.lang = lang;
    }

    // Initialize language on page load
    setLanguage(currentLang);

    // Contact Form Handling — pending Web3Forms integration
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });
                if (response.ok) {
                    contactForm.style.display = 'none';
                    if (formSuccess) {
                        formSuccess.style.display = 'block';
                        const lang = localStorage.getItem('preferredLanguage') || 'en';
                        const msg = formSuccess.getAttribute('data-' + lang);
                        if (msg) formSuccess.textContent = msg;
                    }
                    contactForm.reset();
                }
            } catch (error) {
                console.error('Form error:', error);
            }
        });
    }

    // Newsletter Form Handling
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = newsletterForm.querySelector('input[type="email"]').value;

            // In a real implementation, you would send this to a newsletter service
            console.log('Newsletter signup:', email);

            // Show success message
            const successMessage = currentLang === 'en'
                ? 'Thank you for subscribing! (Integration coming soon)'
                : '¡Gracias por suscribirte! (Integración próximamente)';

            alert(successMessage);

            // Reset form
            newsletterForm.reset();

            // TODO: Implement actual newsletter integration
            // Example: Mailchimp, ConvertKit, or custom solution
        });
    }

    // PDF Download Button Handlers
    const downloadButtons = document.querySelectorAll('.btn-download');
    downloadButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // In a real implementation, this would trigger a PDF download
            const message = currentLang === 'en'
                ? 'Sample PDFs are available upon request. Please contact me to receive them.'
                : 'Las muestras en PDF están disponibles bajo solicitud. Por favor contáctame para recibirlas.';

            alert(message);

            // TODO: Implement actual PDF download or redirect to contact form
            // window.location.href = 'about.html';
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add animation on scroll (optional enhancement)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe package cards for fade-in animation
    document.querySelectorAll('.package-card, .sample-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Helper function to validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Export functions for potential external use
window.tonodevoz = {
    setLanguage: (lang) => {
        localStorage.setItem('preferredLanguage', lang);
        window.location.reload();
    },
    getCurrentLanguage: () => {
        return localStorage.getItem('preferredLanguage') || 'en';
    }
};
