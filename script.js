// script.js

// Smooth scroll for nav links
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

// Active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Fade-in on scroll into view using Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Auto-pause carousels on hover
document.querySelectorAll('.carousel').forEach(carousel => {
    carousel.addEventListener('mouseenter', () => {
        const bsCarousel = bootstrap.Carousel.getInstance(carousel);
        if (bsCarousel) {
            bsCarousel.pause();
        }
    });
    carousel.addEventListener('mouseleave', () => {
        const bsCarousel = bootstrap.Carousel.getInstance(carousel);
        if (bsCarousel) {
            bsCarousel.cycle();
        }
    });
});

// Bootstrap initialization
document.addEventListener('DOMContentLoaded', function() {
    // Initialize carousels with consistent auto-slide behavior
    // Hero Carousel: Auto-slide every 5 seconds, loop continuously
    const heroCarousel = new bootstrap.Carousel(document.getElementById('heroCarousel'), {
        interval: 5000,  // Cuộn sau 5 giây
        wrap: true,      // Lặp lại liên tục
        ride: 'carousel' // Bắt đầu tự động ngay
    });

    // Portfolio Carousel: Auto-slide every 4 seconds, loop continuously
    const portfolioCarousel = new bootstrap.Carousel(document.getElementById('portfolioCarousel'), {
        interval: 4000,  // Cuộn sau 4 giây
        wrap: true,      // Lặp lại liên tục
        ride: 'carousel' // Bắt đầu tự động ngay
    });

    // Testimonial Carousel: Auto-slide every 6 seconds, loop continuously
    const testimonialCarousel = new bootstrap.Carousel(document.getElementById('testimonialCarousel'), {
        interval: 6000,  // Cuộn sau 6 giây
        wrap: true,      // Lặp lại liên tục
        ride: 'carousel' // Bắt đầu tự động ngay
    });

    // Optional: Add indicators for better UX (if not already in HTML)
    // Uncomment and add to HTML if needed
    /*
    heroCarousel._element.querySelector('.carousel-indicators').innerHTML = ''; // Clear if exists
    // ... add indicator code if required
    */
});