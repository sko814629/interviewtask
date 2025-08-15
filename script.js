

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Button click handlers
document.querySelectorAll('.cta-btn, .hero-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.appointment-section').scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form submission
document.querySelector('.appointment-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your appointment request! We will contact you soon.');
});
// Smooth scrolling for navigation links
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
