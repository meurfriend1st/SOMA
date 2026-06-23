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
    const slideInterval = 5000;

    function nextSlide() {
        if(!slides.length) return;
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }
    if(slides.length) {
        setInterval(nextSlide, slideInterval);
    }

    // --- Menu Tabs ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuPanes = document.querySelectorAll('.menu-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            menuPanes.forEach(p => p.classList.remove('active'));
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
            const submitBtn = reservationForm.querySelector('button[type="submit"]');
            
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const guests = document.getElementById('guests').value;
            
            submitBtn.textContent = 'Processing...';
            submitBtn.disabled = true;

            setTimeout(() => {
                reservationForm.style.opacity = '0';
                setTimeout(() => {
                    formSuccess.classList.remove('hidden');
                    formSuccess.style.opacity = '1';
                    
                    const message = `Hello SÖMA! I would like to reserve a table.\n\nName: ${name}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}\nGuests: ${guests}\n\nPlease confirm my reservation.`;
                    const waLink = `https://wa.me/917854887793?text=${encodeURIComponent(message)}`;
                    window.open(waLink, '_blank');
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

    // --- Cart & WhatsApp Logic ---
    let cart = [];
    const cartCountEl = document.getElementById('cart-count');
    const cartTotalEl = document.getElementById('cart-total');
    const cartItemsEl = document.getElementById('cart-items');
    const floatingCart = document.getElementById('floating-cart');
    const cartToggle = document.getElementById('cart-toggle');
    const checkoutBtn = document.getElementById('checkout-btn');

    cartToggle.addEventListener('click', () => {
        if (cart.length > 0) {
            floatingCart.classList.toggle('expanded');
        }
    });

    const addBtns = document.querySelectorAll('.add-to-cart-btn');
    addBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const name = btn.getAttribute('data-name');
            const price = parseInt(btn.getAttribute('data-price'));

            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name, price, quantity: 1 });
            }
            updateCart();

            // Button feedback
            const originalText = btn.textContent;
            btn.textContent = 'Added ✓';
            btn.style.backgroundColor = 'var(--gold)';
            btn.style.color = 'var(--primary-green)';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
                btn.style.color = '';
            }, 1000);
        });
    });

    // Delegate events for + and - buttons inside the cart
    cartItemsEl.addEventListener('click', (e) => {
        if (e.target.classList.contains('cart-plus')) {
            const index = parseInt(e.target.getAttribute('data-index'));
            cart[index].quantity += 1;
            updateCart();
        } else if (e.target.classList.contains('cart-minus')) {
            const index = parseInt(e.target.getAttribute('data-index'));
            if (cart[index].quantity > 1) {
                cart[index].quantity -= 1;
            } else {
                cart.splice(index, 1);
            }
            updateCart();
        }
    });

    function updateCart() {
        cartItemsEl.innerHTML = '';
        let total = 0;
        let count = 0;

        cart.forEach((item, index) => {
            total += item.price * item.quantity;
            count += item.quantity;

            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <div class="cart-item-info">
                    <span class="cart-item-name">${item.name}</span>
                    <span class="cart-item-price">₹${item.price * item.quantity}</span>
                </div>
                <div class="cart-item-controls">
                    <button class="cart-minus" data-index="${index}">-</button>
                    <span>${item.quantity}</span>
                    <button class="cart-plus" data-index="${index}">+</button>
                </div>
            `;
            cartItemsEl.appendChild(itemEl);
        });

        cartCountEl.textContent = count;
        cartTotalEl.textContent = '₹' + total;

        if (cart.length > 0) {
            floatingCart.classList.add('visible');
            if(!floatingCart.classList.contains('expanded')){
                floatingCart.classList.add('pulse');
                setTimeout(() => floatingCart.classList.remove('pulse'), 500);
            }
        } else {
            floatingCart.classList.remove('visible');
            floatingCart.classList.remove('expanded');
        }
    }

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        
        let message = "Hello SÖMA! I would like to order:\n\n";
        let total = 0;
        cart.forEach(item => {
            message += `${item.quantity}x ${item.name} - ₹${item.price * item.quantity}\n`;
            total += item.price * item.quantity;
        });
        message += `\nTotal: ₹${total}\n\nPlease let me know the estimated preparation time. Thank you!`;
        
        // Open WhatsApp chat
        const waLink = `https://wa.me/917854887793?text=${encodeURIComponent(message)}`;
        window.open(waLink, '_blank');
    });

});
