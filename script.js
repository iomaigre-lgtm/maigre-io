// script.js

document.addEventListener('DOMContentLoaded', () => {

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Scroll Storytelling (Intersection Observer) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -15% 0px',
        threshold: 0.1
    };

    const storyObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    const storytellingItems = document.querySelectorAll('.storytelling-item');
    storytellingItems.forEach(item => {
        storyObserver.observe(item);
    });

    // Reveal items already in viewport on load
    setTimeout(() => {
        storytellingItems.forEach(item => {
            const rect = item.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                item.classList.add('is-visible');
            }
        });
    }, 100);

    // --- Mouse Spotlight Effect ---
    const spotlight = document.getElementById('spotlight');
    
    // --- Interactive Native Horizon ---
    const horizon = document.getElementById('interactive-horizon');
    const horizonSun = document.querySelector('.horizon-sun');
    
    if (spotlight || horizon) {
        document.addEventListener('mousemove', (e) => {
            requestAnimationFrame(() => {
                // Spotlight tracking
                if (spotlight) {
                    spotlight.style.left = e.clientX + 'px';
                    spotlight.style.top = e.clientY + 'px';
                }
                
                // Horizon subtle parallax
                if (horizon) {
                    const x = (e.clientX / window.innerWidth - 0.5) * 60; // Max 30px horizontal shift
                    const y = (e.clientY / window.innerHeight - 0.5) * 30; // Max 15px vertical shift
                    
                    horizon.style.transform = `translate(${x}px, ${y}px)`;
                    
                    if (horizonSun) {
                        horizonSun.style.transform = `translate(calc(-50% + ${x * 1.5}px), calc(-50% + ${y * 1.5}px))`;
                    }
                }
            });
        });
    }

    // --- 3D Tilt Effect on Cards ---
    const tiltCards = document.querySelectorAll('.tilt-card');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation based on cursor position relative to center
            const rotateX = ((y - centerY) / centerY) * -5; // max 5 deg rotation
            const rotateY = ((x - centerX) / centerX) * 5;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
        });
        
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });

});
