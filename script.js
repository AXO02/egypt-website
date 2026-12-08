// Simple interactivity for the Egypt website

// Mobile navigation toggle
const nav = document.querySelector('nav');
const navLinks = document.querySelector('.nav-links');

// Sticky header background change on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(26, 26, 46, 0.95)';
    } else {
        header.style.background = '#1a1a2e';
    }
});

// Smooth scrolling for anchor links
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

// Add animation on scroll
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

// Observe all cards
document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Mobile menu toggle (basic)
const createMobileMenu = () => {
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');

    if (window.innerWidth < 768) {
        // Create mobile menu button
        const menuBtn = document.createElement('button');
        menuBtn.className = 'menu-btn';
        menuBtn.innerHTML = '☰';
        menuBtn.style.display = 'none';
        menuBtn.style.fontSize = '1.5rem';
        menuBtn.style.cursor = 'pointer';

        header.insertBefore(menuBtn, nav);

        // Toggle navigation
        menuBtn.addEventListener('click', () => {
            nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
        });
    }
};

createMobileMenu();
window.addEventListener('resize', createMobileMenu);