// Shopping cart functionality
let cart = [];

// Add to cart button functionality
document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.price').textContent;
            
            // Add to cart
            addToCart(productName, productPrice);
            
            // Show feedback
            const originalText = this.textContent;
            this.textContent = 'Added! ✓';
            this.style.backgroundColor = '#27ae60';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
            }, 2000);
        });
    });

    // Contact form handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone')?.value || '';
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Send to backend
            fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, email, phone, subject, message })
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert(`Thank you, ${name}! We've received your message and will get back to you soon.`);
                    contactForm.reset();
                } else {
                    alert('Error: ' + (data.error || 'Failed to send message'));
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Connection error. Please call us at 07045320649');
            });
        });
    }

    // Newsletter form handling
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            // Send to backend
            fetch('/api/newsletter', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email })
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert(`Thank you for subscribing! Check your email at ${email} for updates.`);
                    newsletterForm.reset();
                } else {
                    alert('Error: ' + (data.error || 'Failed to subscribe'));
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Connection error. Please try again or call us.');
            });
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Only apply smooth scroll to same-page links
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Highlight active nav link based on current page
    updateActiveNavLink();
    window.addEventListener('scroll', updateActiveNavLink);
});

// Add product to cart
function addToCart(productName, productPrice) {
    const item = {
        id: cart.length + 1,
        name: productName,
        price: productPrice,
        quantity: 1
    };
    
    cart.push(item);
    console.log('Cart updated:', cart);
}

// Update active nav link
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// CTA button on hero section
document.addEventListener('DOMContentLoaded', function() {
    const shopButton = document.querySelector('.hero .cta-button');
    if (shopButton) {
        shopButton.addEventListener('click', function() {
            window.location.href = 'products.html';
        });
    }

    // Contact sales button
    const contactSalesButton = document.querySelector('.bulk-orders .cta-button');
    if (contactSalesButton) {
        contactSalesButton.addEventListener('click', function() {
            window.location.href = 'contact.html';
        });
    }
});

// Utility function to format currency
function formatCurrency(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}
