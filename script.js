const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// ADD TO CART ANIMATION
const buttons = document.querySelectorAll('.product-card button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        button.innerText = 'Added ✓';
        button.style.background = '#22c55e';

        setTimeout(() => {
            button.innerText = 'Add to Cart';
            button.style.background = '#38bdf8';
        }, 2000);
    });
});

// SCROLL EFFECT
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');

    navbar.style.background = window.scrollY > 50
        ? 'rgba(15,23,42,0.95)'
        : 'rgba(255,255,255,0.05)';
});