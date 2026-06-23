/**
 * SÖMA Restaurant - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = mobileMenu.querySelectorAll('a');

    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    // --- Hero Slideshow ---
    const slides = document.querySelectorAll('.hero-slideshow .slide');
    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds per slide

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    setInterval(nextSlide, slideInterval);

    // --- Menu Tabs ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuPanes = document.querySelectorAll('.menu-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and panes
            tabBtns.forEach(b => b.classList.remove('active'));
            menuPanes.forEach(p => p.classList.remove('active'));

            // Add active class to clicked button and corresponding pane
            btn.classList.add('active');
            const target = btn.getAttribute('data-target');
            document.getElementById(target).classList.add('active');
        });
    });

    // --- Reservation Form ---
    const reservationForm = document.getElementById('reservation-form');
    const formSuccess = document.getElementById('form-success');
    const resetFormBtn = document.getElementById('reset-form');

    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate form submission process
            const submitBtn = reservationForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Processing...';
            submitBtn.disabled = true;

            setTimeout(() => {
                reservationForm.style.opacity = '0';
                setTimeout(() => {
                    formSuccess.classList.remove('hidden');
                    formSuccess.style.opacity = '1';
                }, 300);
            }, 1000);
        });
    }

    if (resetFormBtn) {
        resetFormBtn.addEventListener('click', () => {
            reservationForm.reset();
            const submitBtn = reservationForm.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Confirm Reservation';
            submitBtn.disabled = false;
            
            formSuccess.style.opacity = '0';
            setTimeout(() => {
                formSuccess.classList.add('hidden');
                reservationForm.style.opacity = '1';
            }, 300);
        });
    }

    // --- Newsletter Form ---
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = newsletterForm.querySelector('button');
            btn.textContent = 'Subscribed!';
            btn.style.backgroundColor = 'var(--primary-green)';
            btn.style.color = 'var(--gold)';
            setTimeout(() => {
                newsletterForm.reset();
                btn.textContent = 'Subscribe';
                btn.style.backgroundColor = '';
                btn.style.color = '';
            }, 3000);
        });
    }

    // --- Add to Order Buttons (Demo) ---
    const orderBtns = document.querySelectorAll('.menu-card .btn-small');
    orderBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const originalText = btn.textContent;
            btn.textContent = 'Added ✓';
            btn.style.backgroundColor = 'var(--gold)';
            btn.style.color = 'var(--primary-green)';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
                btn.style.color = '';
            }, 2000);
        });
    });
});
