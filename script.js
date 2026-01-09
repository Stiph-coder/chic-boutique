// Cart array to store items
let cart = [];

// Function to add items to cart
function addToCart(productName) {
    cart.push(productName);
    alert(productName + ' has been added to your cart!');
    updateCartDisplay();
}

// Function to clear cart
function clearCart() {
    if (cart.length === 0) {
        alert('Your cart is already empty!');
    } else {
        cart = [];
        alert('Cart has been cleared!');
        updateCartDisplay();
    }
}

// Function to update cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p>Your cart is empty</p>';
        } else {
            let cartHTML = '<h3>Items in your cart:</h3>';
            cart.forEach((item, index) => {
                cartHTML += `<div class="cart-item">${index + 1}. ${item}</div>`;
            });
            cartHTML += `<p style="margin-top: 1rem; font-size: 1.2rem; font-weight: bold;">Total Items: ${cart.length}</p>`;
            cartItems.innerHTML = cartHTML;
        }
    }
}

// Contact form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        alert('Thank you ' + name + '! Your message has been sent. We will get back to you soon.');
        contactForm.reset();
    });
}

// Update cart display on page load
window.addEventListener('load', function() {
    updateCartDisplay();
});

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});