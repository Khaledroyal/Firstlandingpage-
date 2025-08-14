

// Smooth Scrolling for Navigation Links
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

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
    });
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Package Card Interactions
document.querySelectorAll('.package-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Book Now Button Functionality
document.querySelectorAll('.book-now-btn').forEach(button => {
    button.addEventListener('click', function() {
        const packageCard = this.closest('.package-card');
        const packageName = packageCard.querySelector('h3').textContent;
        const packagePrice = packageCard.querySelector('.amount').textContent;
        
        // Scroll to contact form
        document.querySelector('#contact').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        // Auto-fill package selection in contact form
        setTimeout(() => {
            const packageSelect = document.querySelector('select');
            if (packageSelect) {
                const packageValue = packageName.toLowerCase();
                packageSelect.value = packageValue;
            }
        }, 1000);
        
        // Show success message
        showNotification(`Selected ${packageName} Package - AED ${packagePrice}`, 'success');
    });
});

// Contact Form Submission
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const phone = this.querySelector('input[type="tel"]').value;
        const package = this.querySelector('select').value;
        const message = this.querySelector('textarea').value;
        
        // Validate form
        if (!name || !email || !phone || !package) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }
        
        // Prepare API data
        const apiData = {
            partner_name: name,
            partner_email: email,
            partner_phone: phone,
            name: message || package || "Transportation service inquiry",
            company_id: 5
        };
        
        // Send to API
        fetch('https://us-central1-teamtracker-4f8ed.cloudfunctions.net/api/leads/saveLead', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(apiData)
        })
        .then(response => response.json())
        .then(data => {
            let thankYouUrl = 'thank-you.html';
            const params = new URLSearchParams();
            
            if (data.ticket_number) {
                params.append('ticket', data.ticket_number);
            }
            if (data.message) {
                params.append('message', data.message);
            }
            
            if (params.toString()) {
                thankYouUrl += '?' + params.toString();
            }
            
            window.location.href = thankYouUrl;
        })
        .catch(error => {
            console.error('Error:', error);
            window.location.href = 'thank-you.html';
        });
    });
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.package-card, .loyalty-content, .about-content, .contact-content').forEach(el => {
    observer.observe(el);
});

// Add animation classes to CSS
const style = document.createElement('style');
style.textContent = `
    .package-card,
    .loyalty-content,
    .about-content,
    .contact-content {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .package-card.animate-in,
    .loyalty-content.animate-in,
    .about-content.animate-in,
    .contact-content.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .nav-links.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(10px);
        padding: 20px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }
    
    .mobile-menu-btn.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .mobile-menu-btn.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-btn.active span:nth-child(3) {
        transform: rotate(45deg) translate(-5px, -6px);
    }
    
    @media (max-width: 768px) {
        .nav-links {
            display: none;
        }
    }
`;
document.head.appendChild(style);

// Counter Animation for Stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start) + (element.textContent.includes('+') ? '+' : '');
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + (element.textContent.includes('+') ? '+' : '');
        }
    }
    
    updateCounter();
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            const text = statNumber.textContent;
            const number = parseInt(text.replace(/\D/g, ''));
            
            if (number && !statNumber.classList.contains('animated')) {
                statNumber.classList.add('animated');
                animateCounter(statNumber, number);
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat').forEach(stat => {
    statsObserver.observe(stat);
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
    
    // Parallax for floating cars
    const floatingCars = document.querySelectorAll('.floating-car');
    floatingCars.forEach((car, index) => {
        const speed = 0.3 + (index * 0.1);
        const yPos = scrolled * speed;
        car.style.transform = `translateY(${yPos}px)`;
    });
});



// Initialize tooltips for package details
document.querySelectorAll('.detail-item').forEach(item => {
    const text = item.querySelector('span').textContent;
    item.title = text;
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add loading styles
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
    
    .hero-content {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 1s ease, transform 1s ease;
    }
    
    body.loaded .hero-content {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(loadingStyle);

console.log('Royal Smart Limousine - Premium Transportation Services');
console.log('Website loaded successfully!');

// Hero Form Submission
const heroForm = document.querySelector('#hero-contact-form');
if (heroForm) {
    heroForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const phone = this.querySelector('input[type="tel"]').value;
        const service = this.querySelector('#service-select').value;
        
        // Validate required fields
        if (!name || !email || !phone) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }
        
        // Prepare API data
        const apiData = {
            partner_name: name,
            partner_email: email,
            partner_phone: phone,
            name: service || "Transportation service inquiry",
            company_id: 5
        };
        
        // Send to API
        fetch('https://us-central1-teamtracker-4f8ed.cloudfunctions.net/api/leads/saveLead', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(apiData)
        })
        .then(response => response.json())
        .then(data => {
            let thankYouUrl = 'thank-you.html';
            const params = new URLSearchParams();
            
            if (data.ticket_number) {
                params.append('ticket', data.ticket_number);
            }
            if (data.message) {
                params.append('message', data.message);
            }
            
            if (params.toString()) {
                thankYouUrl += '?' + params.toString();
            }
            
            window.location.href = thankYouUrl;
        })
        .catch(error => {
            console.error('Error:', error);
            window.location.href = 'thank-you.html';
        });
    });
}

// Function to scroll to form and pre-select service
function scrollToForm(serviceName) {
    // Scroll to the hero section
    document.querySelector('.hero').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
    
    // Pre-select the service in the dropdown
    setTimeout(() => {
        const serviceSelect = document.querySelector('#service-select');
        if (serviceSelect) {
            serviceSelect.value = serviceName;
            serviceSelect.focus();
        }
    }, 800);
}

// WhatsApp scroll effect
window.addEventListener('scroll', function() {
    const whatsappBtn = document.querySelector('.whatsapp-float');
    if (whatsappBtn) {
        if (window.scrollY > 100) {
            whatsappBtn.classList.add('scrolled');
        } else {
            whatsappBtn.classList.remove('scrolled');
        }
    }
});

// Fleet Carousel functionality
function initializeFleetCarousel() {
    const fleetContainer = document.querySelector('.fleet-container');
    const fleetCards = document.querySelectorAll('.fleet-card');
    
    if (!fleetContainer || fleetCards.length === 0) {
        console.log('Fleet carousel elements not found');
        return;
    }
    
    console.log('Fleet carousel initialized with', fleetCards.length, 'cards');
    
    let currentSlide = 0;
    const totalSlides = fleetCards.length;
    
    // Drag functionality variables
    let isDragging = false;
    let startPos = 0;
    
    function moveCarousel(direction) {
        currentSlide += direction;
        
        // Loop back to first slide if we go past the last one
        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        }
        
        // Loop to last slide if we go before the first one
        if (currentSlide < 0) {
            currentSlide = totalSlides - 1;
        }
        
        // Calculate the scroll position
        const cardWidth = fleetCards[0].offsetWidth + 40; // 40px is the gap
        const scrollPosition = currentSlide * cardWidth;
        
        // Smooth scroll to the new position
        fleetContainer.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
        });
    }
    
    // Drag functionality
    function dragStart(e) {
        isDragging = true;
        startPos = getPositionX(e);
        fleetContainer.style.cursor = 'grabbing';
        fleetContainer.style.scrollBehavior = 'auto';
        console.log('Drag started');
    }
    
    function dragMove(e) {
        if (!isDragging) return;
        e.preventDefault();
        const currentPosition = getPositionX(e);
        const diff = currentPosition - startPos;
        fleetContainer.scrollLeft -= diff;
        startPos = currentPosition;
    }
    
    function dragEnd() {
        isDragging = false;
        fleetContainer.style.cursor = 'grab';
        fleetContainer.style.scrollBehavior = 'smooth';
        console.log('Drag ended');
    }
    
    function getPositionX(e) {
        return e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
    }
    
    // Add event listeners for drag functionality
    // Mouse events
    fleetContainer.addEventListener('mousedown', dragStart);
    fleetContainer.addEventListener('mousemove', dragMove);
    fleetContainer.addEventListener('mouseup', dragEnd);
    fleetContainer.addEventListener('mouseleave', dragEnd);
    
    // Touch events for mobile
    fleetContainer.addEventListener('touchstart', dragStart);
    fleetContainer.addEventListener('touchmove', dragMove);
    fleetContainer.addEventListener('touchend', dragEnd);
    
    // Prevent context menu on right click
    fleetContainer.addEventListener('contextmenu', e => e.preventDefault());
    
    // Auto-scroll carousel every 5 seconds (only when not dragging)
    let autoScrollInterval = setInterval(() => {
        if (!isDragging) {
            moveCarousel(1);
        }
    }, 5000);
    
    // Pause auto-scroll when user interacts
    fleetContainer.addEventListener('mouseenter', () => {
        clearInterval(autoScrollInterval);
    });
    
    fleetContainer.addEventListener('mouseleave', () => {
        autoScrollInterval = setInterval(() => {
            if (!isDragging) {
                moveCarousel(1);
            }
        }, 5000);
    });
    
    // Make moveCarousel function globally available for button clicks
    window.moveCarousel = moveCarousel;
    
    console.log('Fleet carousel event listeners added');
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing fleet carousel...');
    initializeFleetCarousel();
});

// Also try to initialize if DOM is already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeFleetCarousel);
} else {
    console.log('DOM already loaded, initializing fleet carousel...');
    initializeFleetCarousel();
}



