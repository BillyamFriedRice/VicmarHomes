// Mock Data
const properties = [
    {
        id: 1,
        title: "Modern Family Home",
        location: "Beverly Hills, CA",
        price: "$1,250,000",
        beds: 4,
        baths: 3,
        sqft: "3,200",
        type: "For Sale"
    },
    {
        id: 2,
        title: "Luxury Villa Estate",
        location: "Malibu, CA",
        price: "$2,850,000",
        beds: 5,
        baths: 4,
        sqft: "5,400",
        type: "For Sale"
    },
    {
        id: 3,
        title: "Downtown Condo",
        location: "Los Angeles, CA",
        price: "$650,000",
        beds: 2,
        baths: 2,
        sqft: "1,800",
        type: "For Sale"
    },
    {
        id: 4,
        title: "Suburban Paradise",
        location: "Pasadena, CA",
        price: "$980,000",
        beds: 3,
        baths: 2.5,
        sqft: "2,600",
        type: "For Sale"
    },
    {
        id: 5,
        title: "Beach House",
        location: "Santa Monica, CA",
        price: "$3,200,000",
        beds: 4,
        baths: 3.5,
        sqft: "4,100",
        type: "For Sale"
    },
    {
        id: 6,
        title: "Mountain View Home",
        location: "Glendale, CA",
        price: "$875,000",
        beds: 3,
        baths: 2,
        sqft: "2,400",
        type: "For Sale"
    }
];

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding section
            const sectionId = this.getAttribute('data-section');
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add('active');
                
                // Scroll to top of section
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Footer navigation links
    const footerLinks = document.querySelectorAll('.footer-link[href^="#"]');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            const sectionId = href.substring(1);
            
            // Remove active from all nav links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active to corresponding nav link
            const correspondingNavLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
            if (correspondingNavLink) {
                correspondingNavLink.classList.add('active');
            }
            
            // Show section
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add('active');
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Render properties
    renderProperties();
    
    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    const successMessage = document.getElementById('successMessage');
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        if (email) {
            // Show success message
            successMessage.classList.add('show');
            this.reset();
            
            // Hide message after 3 seconds
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 3000);
        }
    });
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show alert (you can replace this with a better notification)
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
    
    // Smooth scroll for hash links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Navbar scroll effect
    let lastScroll = 0;
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            navbar.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        }
        
        lastScroll = currentScroll;
    });
});

// Render properties function
function renderProperties() {
    const propertiesGrid = document.getElementById('propertiesGrid');
    
    properties.forEach((property, index) => {
        const propertyCard = document.createElement('div');
        propertyCard.className = 'property-card';
        propertyCard.style.animationDelay = `${index * 0.1}s`;
        
        propertyCard.innerHTML = `
            <div class="property-image">
                Property Image
            </div>
            <div class="property-content">
                <div class="property-header">
                    <span class="property-badge">${property.type}</span>
                    <span class="property-price">${property.price}</span>
                </div>
                <h3 class="property-title">${property.title}</h3>
                <div class="property-location">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <span>${property.location}</span>
                </div>
                <div class="property-details">
                    <div class="detail-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="9" y1="3" x2="9" y2="21"></line>
                        </svg>
                        <span>${property.beds} Beds</span>
                    </div>
                    <div class="detail-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <circle cx="12" cy="12" r="6"></circle>
                            <circle cx="12" cy="12" r="2"></circle>
                        </svg>
                        <span>${property.baths} Baths</span>
                    </div>
                    <div class="detail-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                        </svg>
                        <span>${property.sqft} sqft</span>
                    </div>
                </div>
                <button class="property-btn" onclick="viewPropertyDetails(${property.id})">View Details</button>
            </div>
        `;
        
        propertiesGrid.appendChild(propertyCard);
    });
}

// View property details function
function viewPropertyDetails(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (property) {
        alert(`Property Details:\n\nTitle: ${property.title}\nLocation: ${property.location}\nPrice: ${property.price}\nBeds: ${property.beds}\nBaths: ${property.baths}\nArea: ${property.sqft} sqft\n\nThis will be connected to a detailed property page in the backend.`);
    }
}

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all property and service cards
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const cards = document.querySelectorAll('.property-card, .service-card');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }, 100);
});