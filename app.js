// Refyne Pitch App - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    initializeCounters();
    initializeProgressBars();
    initializeProgressRings();
    initializeScrollAnimations();
    initializeIntersectionObserver();
    initializeHeroMetrics();
    initializeSmoothScroll();
    enhanceCardInteractions();
    
    // Stagger animation for hero metrics
    setTimeout(() => {
        const metricCards = document.querySelectorAll('.metric-card');
        staggerAnimation(metricCards, 200);
    }, 500);
});

// Smooth scroll function
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Counter animation function
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = start + (target * easeOutQuart);
        
        // Handle decimal values
        if (target % 1 !== 0) {
            element.textContent = current.toFixed(1);
        } else {
            element.textContent = Math.floor(current);
        }
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Initialize all counters
function initializeCounters() {
    const counters = document.querySelectorAll('.counter, .metric-value');
    
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        if (target) {
            // Reset counter
            counter.textContent = '0';
            
            // Start animation when in view
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter(counter, target);
                        observer.unobserve(counter);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(counter);
        }
    });
}

// Progress bar animations
function initializeProgressBars() {
    const progressBars = document.querySelectorAll('.stat-progress');
    
    progressBars.forEach(bar => {
        const targetWidth = bar.getAttribute('data-width');
        if (targetWidth) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            bar.style.width = targetWidth + '%';
                        }, 500);
                        observer.unobserve(bar);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(bar);
        }
    });
}

// Progress ring animations
function initializeProgressRings() {
    const progressRings = document.querySelectorAll('.progress-ring');
    
    progressRings.forEach(ring => {
        const percentage = ring.getAttribute('data-percentage');
        const circle = ring.querySelector('circle:last-child');
        
        if (percentage && circle) {
            const circumference = 2 * Math.PI * 25; // radius is 25
            const offset = circumference - (percentage / 100) * circumference;
            
            // Set initial state
            circle.style.strokeDasharray = circumference;
            circle.style.strokeDashoffset = circumference;
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            circle.style.strokeDashoffset = offset;
                        }, 800);
                        observer.unobserve(ring);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(ring);
        }
    });
}

// BTL Card toggle functionality - Fixed for all cards
function toggleCard(button) {
    const card = button.closest('.btl-card');
    const isExpanded = card.classList.contains('expanded');
    
    // Close all other cards
    document.querySelectorAll('.btl-card.expanded').forEach(otherCard => {
        if (otherCard !== card) {
            otherCard.classList.remove('expanded');
            const otherButton = otherCard.querySelector('.expand-btn');
            if (otherButton) {
                otherButton.textContent = 'View Details';
            }
            // Remove expanded content
            const expandedContent = otherCard.querySelector('.expanded-content');
            if (expandedContent) {
                expandedContent.remove();
            }
        }
    });
    
    // Toggle current card
    if (isExpanded) {
        card.classList.remove('expanded');
        button.textContent = 'View Details';
        // Remove expanded content
        const expandedContent = card.querySelector('.expanded-content');
        if (expandedContent) {
            expandedContent.remove();
        }
    } else {
        card.classList.add('expanded');
        button.textContent = 'Hide Details';
        
        // Add expanded details
        const cardType = card.getAttribute('data-type');
        addExpandedContent(card, cardType);
    }
}

// Add expanded content to cards - Fixed content for all card types
function addExpandedContent(card, type) {
    // Remove existing expanded content
    const existingExpanded = card.querySelector('.expanded-content');
    if (existingExpanded) {
        existingExpanded.remove();
    }
    
    const expandedContent = document.createElement('div');
    expandedContent.className = 'expanded-content';
    expandedContent.style.cssText = `
        margin-top: 1rem;
        padding: 1.5rem;
        background: var(--color-bg-1);
        border-radius: var(--radius-base);
        font-size: 0.875rem;
        line-height: 1.6;
        border-left: 4px solid var(--refyne-green-primary);
        animation: slideDown 0.3s ease-out;
    `;
    
    let content = '';
    
    switch(type) {
        case 'Physical Activation':
            content = `
                <div style="margin-bottom: 1rem;">
                    <strong style="color: var(--refyne-teal-primary);">Campaign Strategy:</strong> 
                    Created 150+ performance-driven content pieces across all 74 IPL matches, 
                    targeting different investor segments with personalized activation strategies.
                </div>
                <div style="margin-bottom: 1rem;">
                    <strong style="color: var(--refyne-teal-primary);">BTL Approach:</strong> 
                    Combined digital content with on-ground activations, creating seamless BTL experiences 
                    that drove both awareness and conversion.
                </div>
                <div>
                    <strong style="color: var(--refyne-green-primary);">Results Achieved:</strong> 
                    47% increase in first-time investments and 52% boost in repeat investments, 
                    demonstrating strong BTL engagement and conversion optimization.
                </div>
            `;
            break;
        case 'Enterprise Scale Events':
            content = `
                <div style="margin-bottom: 1rem;">
                    <strong style="color: var(--refyne-teal-primary);">Enterprise Activation:</strong> 
                    Managed large-scale World Cup campaigns with on-ground presence across major cities, 
                    integrating digital and physical touchpoints for maximum impact.
                </div>
                <div style="margin-bottom: 1rem;">
                    <strong style="color: var(--refyne-teal-primary);">Scale & Reach:</strong> 
                    Coordinated multi-city activations with government partnerships, reaching millions 
                    of users through strategic BTL placement and engagement.
                </div>
                <div>
                    <strong style="color: var(--refyne-green-primary);">Business Impact:</strong> 
                    Achieved 21% growth in DTH/Broadband subscriptions and significant UPI adoption 
                    through targeted enterprise and consumer activations.
                </div>
            `;
            break;
        case 'Community Building':
            content = `
                <div style="margin-bottom: 1rem;">
                    <strong style="color: var(--refyne-teal-primary);">Gaming Tournament Strategy:</strong> 
                    Organized physical gaming events and tournaments that combined digital gaming 
                    with real-world community engagement and brand activations.
                </div>
                <div style="margin-bottom: 1rem;">
                    <strong style="color: var(--refyne-teal-primary);">Community Engagement:</strong> 
                    Built passionate gaming communities through BTL events, creating lasting brand 
                    loyalty and driving viral word-of-mouth marketing.
                </div>
                <div>
                    <strong style="color: var(--refyne-green-primary);">Engagement Results:</strong> 
                    54% DAU increase and 77% MAU growth with viral social media engagement, 
                    proving effectiveness of BTL community-building strategies.
                </div>
            `;
            break;
        default:
            content = '<div>Additional details about this experience and its relevance to BTL growth strategies.</div>';
    }
    
    expandedContent.innerHTML = content;
    
    // Add slideDown animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from {
                opacity: 0;
                max-height: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                max-height: 300px;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    card.appendChild(expandedContent);
}

// Fixed advantage card toggle with proper content expansion
function toggleAdvantage(card) {
    const isExpanded = card.classList.contains('expanded');
    
    // Close all other advantage cards
    document.querySelectorAll('.advantage-card.expanded').forEach(otherCard => {
        if (otherCard !== card) {
            otherCard.classList.remove('expanded');
        }
    });
    
    // Toggle current card
    if (isExpanded) {
        card.classList.remove('expanded');
    } else {
        card.classList.add('expanded');
        
        // Enhance the details section visibility
        const details = card.querySelector('.advantage-details');
        if (details) {
            details.style.maxHeight = '200px';
            details.style.padding = '1rem 0';
            details.style.borderTop = '1px solid var(--color-border)';
            details.style.marginTop = '1rem';
        }
    }
}

// Scroll animations
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.btl-card, .stat-card, .pnl-card, .insight-card, .advantage-card, .fit-item');
    
    animatedElements.forEach(element => {
        element.classList.add('animate-in');
    });
}

// Intersection Observer for scroll animations
function initializeIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.animate-in');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Staggered animation for multiple elements
function staggerAnimation(elements, delay = 100) {
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('visible');
        }, index * delay);
    });
}

// Smooth scroll for navigation
function initializeSmoothScroll() {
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
}

// Initialize hero metrics animation on page load
function initializeHeroMetrics() {
    setTimeout(() => {
        const heroMetrics = document.querySelectorAll('.metric-value');
        heroMetrics.forEach(metric => {
            const target = parseFloat(metric.getAttribute('data-target'));
            if (target) {
                animateCounter(metric, target, 3000);
            }
        });
    }, 1000);
}

// Handle card hover effects with additional information
function enhanceCardInteractions() {
    const cards = document.querySelectorAll('.btl-card, .advantage-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('expanded')) {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('expanded')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
}

// Handle mobile responsiveness enhancements
function handleMobileEnhancements() {
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // Reduce animation duration for mobile
        const style = document.createElement('style');
        style.textContent = `
            .animate-in { transition-duration: 0.4s !important; }
            .counter { transition-duration: 1.5s !important; }
        `;
        document.head.appendChild(style);
    }
}

// Window resize handler
window.addEventListener('resize', handleMobileEnhancements);
handleMobileEnhancements(); // Run on initial load

// Accessibility enhancements
function enhanceAccessibility() {
    // Add keyboard navigation for interactive cards
    const interactiveCards = document.querySelectorAll('.btl-card, .advantage-card');
    
    interactiveCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (this.classList.contains('btl-card')) {
                    const button = this.querySelector('.expand-btn');
                    if (button) button.click();
                } else if (this.classList.contains('advantage-card')) {
                    toggleAdvantage(this);
                }
            }
        });
    });
    
    // Add aria-labels where needed
    const progressRings = document.querySelectorAll('.progress-ring');
    progressRings.forEach(ring => {
        const percentage = ring.getAttribute('data-percentage');
        ring.setAttribute('aria-label', `Progress: ${percentage}%`);
    });
}

// Initialize accessibility enhancements
document.addEventListener('DOMContentLoaded', enhanceAccessibility);

// Add click tracking for analytics (placeholder)
function trackClick(eventName, properties = {}) {
    console.log('Track:', eventName, properties);
    // This would integrate with actual analytics in production
}

// Add click tracking to important buttons
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('.hero-cta, .cta-links .btn');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            trackClick('CTA_Click', { button: buttonText });
        });
    });
});

// Performance optimization functions
const animationQueue = [];
let isProcessingQueue = false;

function addToAnimationQueue(callback) {
    animationQueue.push(callback);
    processQueue();
}

function processQueue() {
    if (isProcessingQueue || animationQueue.length === 0) return;
    
    isProcessingQueue = true;
    const callback = animationQueue.shift();
    
    requestAnimationFrame(() => {
        callback();
        isProcessingQueue = false;
        processQueue();
    });
}

// Export functions for potential external use
window.RefynePitchApp = {
    scrollToSection,
    toggleCard,
    toggleAdvantage,
    animateCounter,
    trackClick
};