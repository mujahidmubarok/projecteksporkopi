// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
        });
    });
});

// Smooth scrolling for navigation links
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

// Animated counter for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Intersection Observer for stats animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('[data-count]');
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observe stats section
const statsSection = document.querySelector('[data-count]')?.closest('section');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Contact form handling
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        company: document.getElementById('company').value,
        email: document.getElementById('email').value,
        country: document.getElementById('country').value,
        coffeeType: document.getElementById('coffee-type').value,
        message: document.getElementById('message').value
    };
    
    // Validate form
    if (!formData.company || !formData.email || !formData.country) {
        showNotification('Mohon lengkapi semua field yang wajib diisi', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Mengirim inquiry...', 'info');
    
    setTimeout(() => {
        showNotification('Inquiry berhasil dikirim! Kami akan menghubungi Anda dalam 24 jam.', 'success');
        this.reset();
    }, 1500);
});

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification fixed top-20 right-4 z-50 px-6 py-4 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300`;
    
    // Set colors based on type
    switch(type) {
        case 'success':
            notification.classList.add('bg-green-500', 'text-white');
            break;
        case 'error':
            notification.classList.add('bg-red-500', 'text-white');
            break;
        case 'info':
            notification.classList.add('bg-blue-500', 'text-white');
            break;
        default:
            notification.classList.add('bg-gray-500', 'text-white');
    }
    
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
        }
    });
}, observerOptions);

// Add animation classes to elements
document.addEventListener('DOMContentLoaded', function() {
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .animate-fade-in-up {
            animation: fadeInUp 0.6s ease-out forwards;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease-out;
        }
    `;
    document.head.appendChild(style);
    
    // Apply animation classes to sections
    const animatedElements = document.querySelectorAll('section > div, .grid > div');
    animatedElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        scrollObserver.observe(el);
    });
});

// Product detail modal functionality
function showProductDetail(productName) {
    const productDetails = {
        'arabica-aceh': {
            name: 'Arabica Aceh Gayo',
            description: 'Kopi arabica premium dari dataran tinggi Aceh dengan ketinggian 1200-1700 mdpl. Memiliki aroma floral yang khas dengan rasa fruity dan acidity yang seimbang.',
            specs: {
                'Varietas': 'Typica, Bourbon, Catimor',
                'Ketinggian': '1200-1700 mdpl',
                'Proses': 'Fully Washed, Semi Washed',
                'Grade': 'Grade 1 (defect <11)',
                'Moisture': '12-13%',
                'Screen Size': '15+ (85%)'
            }
        },
        'arabica-toraja': {
            name: 'Arabica Toraja',
            description: 'Kopi eksklusif dari Sulawesi Selatan dengan karakter earthy dan body yang full. Dikenal dengan kompleksitas rasa yang unik dan after taste yang panjang.',
            specs: {
                'Varietas': 'S795, Typica',
                'Ketinggian': '1400-1800 mdpl',
                'Proses': 'Semi Washed',
                'Grade': 'Grade 1 (defect <8)',
                'Moisture': '11-12%',
                'Screen Size': '16+ (90%)'
            }
        },
        'robusta-lampung': {
            name: 'Robusta Lampung',
            description: 'Kopi robusta berkualitas tinggi dengan kadar kafein tinggi dan rasa yang bold. Cocok untuk espresso blend dan instant coffee.',
            specs: {
                'Varietas': 'Robusta',
                'Ketinggian': '600-1200 mdpl',
                'Proses': 'Natural, Semi Washed',
                'Grade': 'Grade 1 (defect <20)',
                'Moisture': '12-13%',
                'Screen Size': '13+ (80%)'
            }
        }
    };
    
    // This would typically open a modal - for now just show an alert
    const product = productDetails[productName];
    if (product) {
        let specsList = Object.entries(product.specs)
            .map(([key, value]) => `${key}: ${value}`)
            .join('\n');
        
        alert(`${product.name}\n\n${product.description}\n\nSpesifikasi:\n${specsList}`);
    }
}

// Add click handlers to product detail buttons
document.addEventListener('DOMContentLoaded', function() {
    const productButtons = document.querySelectorAll('[data-product]');
    productButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productType = this.getAttribute('data-product');
            showProductDetail(productType);
        });
    });
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.classList.add('bg-white/95', 'backdrop-blur-sm');
    } else {
        nav.classList.remove('bg-white/95', 'backdrop-blur-sm');
    }
});

// Loading animation for buttons
function addLoadingState(button, originalText) {
    button.disabled = true;
    button.innerHTML = `<i class="fas fa-spinner fa-spin mr-2"></i>Loading...`;
    
    setTimeout(() => {
        button.disabled = false;
        button.innerHTML = originalText;
    }, 2000);
}

// Add loading states to CTA buttons
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('button:not([type="submit"])');
    ctaButtons.forEach(button => {
        const originalText = button.innerHTML;
        button.addEventListener('click', function() {
            if (!this.disabled) {
                addLoadingState(this, originalText);
            }
        });
    });
});
