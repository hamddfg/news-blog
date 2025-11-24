// Sample health articles data
const healthArticles = [
    {
        id: 1,
        title: "10 Superfoods That Boost Your Immune System",
        excerpt: "Discover the power of nutrient-rich foods that can help strengthen your body's natural defense system.",
        category: "nutrition",
        date: "2024-01-15",
        icon: "fas fa-apple-alt"
    },
    {
        id: 2,
        title: "Simple 15-Minute Home Workouts for Busy People",
        excerpt: "Effective exercise routines you can do at home without any equipment to stay fit and healthy.",
        category: "fitness",
        date: "2024-01-12",
        icon: "fas fa-dumbbell"
    },
    {
        id: 3,
        title: "Managing Stress: 7 Proven Techniques for Mental Wellness",
        excerpt: "Evidence-based strategies to reduce stress and improve your mental health in today's fast-paced world.",
        category: "mental-health",
        date: "2024-01-10",
        icon: "fas fa-brain"
    },
    {
        id: 4,
        title: "The Complete Guide to Better Sleep Hygiene",
        excerpt: "Learn how to improve your sleep quality with simple lifestyle changes and healthy bedtime routines.",
        category: "lifestyle",
        date: "2024-01-08",
        icon: "fas fa-bed"
    },
    {
        id: 5,
        title: "Hydration 101: How Much Water Do You Really Need?",
        excerpt: "Understanding your body's hydration needs and tips for staying properly hydrated throughout the day.",
        category: "nutrition",
        date: "2024-01-05",
        icon: "fas fa-tint"
    },
    {
        id: 6,
        title: "Mindfulness Meditation for Beginners",
        excerpt: "A step-by-step guide to starting your mindfulness journey and reducing anxiety naturally.",
        category: "mental-health",
        date: "2024-01-03",
        icon: "fas fa-leaf"
    }
];

// DOM elements
const articlesGrid = document.getElementById('articlesGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryCards = document.querySelectorAll('.category-card');
const newsletterForm = document.getElementById('newsletterForm');
const contactForm = document.getElementById('contactForm');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    loadArticles();
    setupEventListeners();
    setupSmoothScrolling();
});

// Load and display articles
function loadArticles(filter = '') {
    let filteredArticles = healthArticles;
    
    if (filter) {
        filteredArticles = healthArticles.filter(article => 
            article.category === filter || 
            article.title.toLowerCase().includes(filter.toLowerCase()) ||
            article.excerpt.toLowerCase().includes(filter.toLowerCase())
        );
    }
    
    articlesGrid.innerHTML = '';
    
    filteredArticles.forEach(article => {
        const articleCard = createArticleCard(article);
        articlesGrid.appendChild(articleCard);
    });
    
    if (filteredArticles.length === 0) {
        articlesGrid.innerHTML = '<p style="text-align: center; grid-column: 1 / -1; font-size: 1.2rem; color: #666;">No articles found matching your search.</p>';
    }
}

// Create article card element
function createArticleCard(article) {
    const card = document.createElement('div');
    card.className = 'article-card';
    card.innerHTML = `
        <div class="article-image">
            <i class="${article.icon}"></i>
        </div>
        <div class="article-content">
            <div class="article-meta">
                <span class="article-category">${formatCategory(article.category)}</span>
                <span class="article-date">${formatDate(article.date)}</span>
            </div>
            <h3>${article.title}</h3>
            <p>${article.excerpt}</p>
            <a href="#" class="read-more" data-id="${article.id}">
                Read More <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    `;
    
    // Add click event for read more
    card.querySelector('.read-more').addEventListener('click', function(e) {
        e.preventDefault();
        openArticle(article);
    });
    
    return card;
}

// Format category name
function formatCategory(category) {
    return category.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Open article (simulate reading)
function openArticle(article) {
    alert(`Opening article: "${article.title}"\n\nIn a real implementation, this would open the full article page with detailed content, images, and related articles.`);
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Category filtering
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            loadArticles(category);
            
            // Visual feedback
            categoryCards.forEach(c => c.style.transform = 'scale(1)');
            this.style.transform = 'scale(1.05)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
    
    // Newsletter form
    newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    
    // Contact form
    contactForm.addEventListener('submit', handleContactSubmit);
    
    // Mobile navigation
    hamburger.addEventListener('click', toggleMobileNav);
    
    // Close mobile nav when clicking on links
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Perform search
function performSearch() {
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        loadArticles(searchTerm);
        // Scroll to articles section
        document.getElementById('articles').scrollIntoView({ behavior: 'smooth' });
    }
}

// Handle newsletter subscription
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('emailInput').value;
    const messageDiv = document.getElementById('newsletterMessage');
    
    // Simulate subscription process
    messageDiv.innerHTML = '<div class="loading"></div> Subscribing...';
    
    setTimeout(() => {
        if (validateEmail(email)) {
            messageDiv.innerHTML = '<div class="message success">Thank you for subscribing! Check your email for confirmation.</div>';
            newsletterForm.reset();
        } else {
            messageDiv.innerHTML = '<div class="message error">Please enter a valid email address.</div>';
        }
        
        // Clear message after 5 seconds
        setTimeout(() => {
            messageDiv.innerHTML = '';
        }, 5000);
    }, 1500);
}

// Handle contact form submission
function handleContactSubmit(e) {
    e.preventDefault();
    const messageDiv = document.getElementById('contactMessage');
    
    // Simulate form submission
    messageDiv.innerHTML = '<div class="loading"></div> Sending message...';
    
    setTimeout(() => {
        messageDiv.innerHTML = '<div class="message success">Thank you for your message! We\'ll get back to you soon.</div>';
        contactForm.reset();
        
        // Clear message after 5 seconds
        setTimeout(() => {
            messageDiv.innerHTML = '';
        }, 5000);
    }, 1500);
}

// Toggle mobile navigation
function toggleMobileNav() {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

// Setup smooth scrolling for navigation links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 70; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(102, 126, 234, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        header.style.backdropFilter = 'none';
    }
});

// Add loading states for better UX
function showLoading(element) {
    element.innerHTML = '<div class="loading"></div>';
}

// Simulate real-time features
function addInteractiveFeatures() {
    // Add view counters to articles (simulation)
    const articles = document.querySelectorAll('.article-card');
    articles.forEach((card, index) => {
        const views = Math.floor(Math.random() * 1000) + 100;
        const viewsElement = document.createElement('span');
        viewsElement.className = 'article-views';
        viewsElement.innerHTML = `<i class="fas fa-eye"></i> ${views} views`;
        viewsElement.style.fontSize = '0.8rem';
        viewsElement.style.color = '#999';
        
        const metaDiv = card.querySelector('.article-meta');
        if (metaDiv) {
            metaDiv.appendChild(viewsElement);
        }
    });
}

// Initialize interactive features after articles load
setTimeout(addInteractiveFeatures, 1000);

// Add some health tips as notifications (simulation)
function showHealthTip() {
    const tips = [
        "💧 Remember to drink water! Aim for 8 glasses a day.",
        "🚶‍♀️ Take a 5-minute walk break every hour.",
        "🥗 Include colorful fruits and vegetables in your meals.",
        "😴 Maintain a consistent sleep schedule for better health.",
        "🧘‍♀️ Take 3 deep breaths to reduce stress."
    ];
    
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    
    // Create notification (simple implementation)
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1001;
        max-width: 300px;
        font-size: 0.9rem;
        animation: slideIn 0.5s ease;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center;">
            <span>${randomTip}</span>
            <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: white; font-size: 1.2rem; cursor: pointer; margin-left: 10px;">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Show health tip every 30 seconds (for demo purposes)
setInterval(showHealthTip, 30000);

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
