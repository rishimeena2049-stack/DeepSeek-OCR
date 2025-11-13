// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navActions = document.querySelector('.nav-actions');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navActions.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Smooth Scrolling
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

// Navbar Scroll Effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    } else if (currentScroll > lastScroll) {
        // Scrolling down
        navbar.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        navbar.style.transform = 'translateY(0)';
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    }
    
    lastScroll = currentScroll;
});

// Form Input Animation
const formInputs = document.querySelectorAll('.form-input');

formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.style.transform = 'scale(1)';
    });
});

// Intersection Observer for Animations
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

// Observe elements for animation
const animateElements = document.querySelectorAll('.feature-card, .city-card, .safety-feature');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Request Now Button Handler
const requestButton = document.querySelector('.btn-hero');
if (requestButton) {
    requestButton.addEventListener('click', () => {
        const pickupInput = document.querySelectorAll('.form-input')[0];
        const destinationInput = document.querySelectorAll('.form-input')[1];
        
        if (!pickupInput.value || !destinationInput.value) {
            alert('Please enter both pickup and destination locations');
            return;
        }
        
        // Simulate request
        requestButton.textContent = 'Finding drivers...';
        requestButton.style.background = '#06c167';
        
        setTimeout(() => {
            requestButton.textContent = 'Driver found!';
            setTimeout(() => {
                requestButton.textContent = 'Request now';
                requestButton.style.background = '#000000';
            }, 2000);
        }, 1500);
    });
}

// Feature Cards Hover Effect
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.background = '#ffffff';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.background = '#f6f6f6';
    });
});

// City Cards Click Handler
const cityCards = document.querySelectorAll('.city-card');
cityCards.forEach(card => {
    card.addEventListener('click', () => {
        const cityName = card.querySelector('h3').textContent;
        console.log(`Selected city: ${cityName}`);
        // You can add more functionality here
    });
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage && scrolled < 800) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Dynamic Earnings Counter
const earningsAmount = document.querySelector('.earnings-amount');
if (earningsAmount) {
    let currentAmount = 0;
    const targetAmount = 247.50;
    const duration = 2000;
    const increment = targetAmount / (duration / 16);
    
    const updateEarnings = () => {
        currentAmount += increment;
        if (currentAmount < targetAmount) {
            earningsAmount.textContent = `$${currentAmount.toFixed(2)}`;
            requestAnimationFrame(updateEarnings);
        } else {
            earningsAmount.textContent = `$${targetAmount.toFixed(2)}`;
        }
    };
    
    // Start animation when element is visible
    const earningsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateEarnings();
                earningsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    earningsObserver.observe(earningsAmount);
}

console.log('RideShare landing page loaded successfully!');
