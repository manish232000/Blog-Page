// Sample blog data
// Updated blog data with full content
const blogPosts = [
    {
        id: 1,
        title: "The Future of Web Development",
        excerpt: "Explore the latest trends and technologies shaping the future of web development and how they will impact developers.",
        author: "Jane Smith",
        date: "2023-10-15",
        category: "technology",
        image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        fullContent: `
            <h2>The Evolution of Web Development</h2>
            <p>Web development has come a long way from static HTML pages to dynamic, interactive applications. The future promises even more exciting changes that will transform how we build and experience the web.</p>
            
            <h3>Emerging Technologies</h3>
            <p>Several technologies are shaping the future of web development:</p>
            <ul>
                <li><strong>WebAssembly (Wasm):</strong> Enables high-performance applications running in the browser</li>
                <li><strong>Progressive Web Apps (PWAs):</strong> Blurring the line between web and mobile apps</li>
                <li><strong>AI and Machine Learning:</strong> Integrating intelligent features directly into web applications</li>
                <li><strong>Web3 and Blockchain:</strong> Decentralized applications and new economic models</li>
            </ul>
            
            <h3>The Rise of Jamstack</h3>
            <p>Jamstack architecture (JavaScript, APIs, and Markup) is revolutionizing how we build websites. By decoupling the frontend from the backend, developers can create faster, more secure, and scalable applications.</p>
            
            <h3>No-Code/Low-Code Platforms</h3>
            <p>These platforms are making web development more accessible, allowing non-technical users to create complex applications through visual interfaces.</p>
            
            <h3>Conclusion</h3>
            <p>The future of web development is exciting and diverse. Developers who adapt to these changes and continuously learn new technologies will thrive in this evolving landscape.</p>
        `
    },
    {
        id: 2,
        title: "Minimalist Design Principles",
        excerpt: "Learn how minimalist design can improve user experience and create more effective digital products.",
        author: "John Doe",
        date: "2023-10-10",
        category: "design",
        image: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        fullContent: `
            <h2>The Power of Minimalism in Design</h2>
            <p>Minimalist design isn't just about using less - it's about using exactly what's necessary to create the most effective user experience.</p>
            
            <h3>Core Principles of Minimalist Design</h3>
            <ul>
                <li><strong>Simplicity:</strong> Remove unnecessary elements that don't serve a purpose</li>
                <li><strong>Whitespace:</strong> Use breathing room to guide user attention</li>
                <li><strong>Typography:</strong> Let text speak through careful font selection and hierarchy</li>
                <li><strong>Color:</strong> Use limited color palettes to create harmony</li>
                <li><strong>Functionality:</strong> Every element must serve a clear purpose</li>
            </ul>
            
            <h3>Benefits of Minimalist Design</h3>
            <p>Minimalist design offers numerous advantages:</p>
            <ul>
                <li>Faster loading times</li>
                <li>Better mobile responsiveness</li>
                <li>Improved user focus</li>
                <li>Enhanced accessibility</li>
                <li>Timeless aesthetic appeal</li>
            </ul>
            
            <h3>Implementation Tips</h3>
            <p>When implementing minimalist design:</p>
            <ol>
                <li>Start with a content-first approach</li>
                <li>Use grid systems for consistency</li>
                <li>Limit color palette to 2-3 primary colors</li>
                <li>Choose fonts that enhance readability</li>
                <li>Test with real users regularly</li>
            </ol>
            
            <h3>Conclusion</h3>
            <p>Minimalist design creates experiences that are both beautiful and functional. By focusing on what truly matters, we can create digital products that users love to interact with.</p>
        `
    },
    {
        id: 3,
        title: "Building a Successful Startup",
        excerpt: "Key strategies and insights for entrepreneurs looking to build and scale successful startup businesses.",
        author: "Alex Johnson",
        date: "2023-10-05",
        category: "business",
        image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        fullContent: `
            <h2>From Idea to Successful Startup</h2>
            <p>Building a startup is one of the most challenging yet rewarding journeys an entrepreneur can undertake. Here's a comprehensive guide to navigating this path successfully.</p>
            
            <h3>Finding the Right Problem to Solve</h3>
            <p>The foundation of any successful startup is solving a real problem. Conduct thorough market research to identify:</p>
            <ul>
                <li>Pain points in existing solutions</li>
                <li>Market size and growth potential</li>
                <li>Target customer demographics</li>
                <li>Competitive landscape</li>
            </ul>
            
            <h3>Building Your MVP</h3>
            <p>Create a Minimum Viable Product that addresses the core problem without unnecessary features. Focus on:</p>
            <ul>
                <li>Core functionality that delivers value</li>
                <li>User feedback collection mechanisms</li>
                <li>Scalable architecture foundations</li>
                <li>Basic but effective user experience</li>
            </ul>
            
            <h3>Funding Strategies</h3>
            <p>Consider these funding options:</p>
            <ul>
                <li><strong>Bootstrapping:</strong> Self-funding through personal savings or revenue</li>
                <li><strong>Angel Investors:</strong> Individual investors providing early-stage capital</li>
                <li><strong>Venture Capital:</strong> Institutional funding for high-growth potential</li>
                <li><strong>Crowdfunding:</strong> Raising small amounts from many people</li>
            </ul>
            
            <h3>Scaling Your Business</h3>
            <p>Once you have product-market fit, focus on scaling:</p>
            <ol>
                <li>Optimize your marketing channels</li>
                <li>Build a strong company culture</li>
                <li>Implement scalable processes</li>
                <li>Expand to new markets strategically</li>
            </ol>
            
            <h3>Conclusion</h3>
            <p>Success in startups requires resilience, adaptability, and continuous learning. Focus on creating real value, and the growth will follow.</p>
        `
    },
    {
        id: 4,
        title: "The Art of Productivity",
        excerpt: "Discover techniques and habits that can help you become more productive and achieve your goals faster.",
        author: "Sarah Williams",
        date: "2023-09-28",
        category: "lifestyle",
        image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        fullContent: `
            <h2>Mastering Personal Productivity</h2>
            <p>Productivity isn't about doing more things - it's about doing the right things efficiently. Here's how to master the art of productivity.</p>
            
            <h3>Time Management Techniques</h3>
            <p>Effective time management is crucial for productivity:</p>
            <ul>
                <li><strong>Pomodoro Technique:</strong> Work in focused 25-minute intervals</li>
                <li><strong>Time Blocking:</strong> Schedule specific blocks for different tasks</li>
                <li><strong>Eisenhower Matrix:</strong> Prioritize tasks by urgency and importance</li>
                <li><strong>80/20 Rule:</strong> Focus on the 20% of tasks that deliver 80% of results</li>
            </ul>
            
            <h3>Building Productive Habits</h3>
            <p>Consistent habits form the foundation of lasting productivity:</p>
            <ul>
                <li>Start your day with a morning routine</li>
                <li>Set clear daily priorities</li>
                <li>Take regular breaks to maintain focus</li>
                <li>Review your progress weekly</li>
                <li>Practice saying no to non-essential tasks</li>
            </ul>
            
            <h3>Tools for Productivity</h3>
            <p>Leverage technology to enhance your productivity:</p>
            <ul>
                <li>Task management apps (Todoist, Trello, Asana)</li>
                <li>Note-taking tools (Evernote, Notion, Obsidian)</li>
                <li>Calendar apps for scheduling</li>
                <li>Focus apps to minimize distractions</li>
            </ul>
            
            <h3>Mindset and Productivity</h3>
            <p>Your mindset significantly impacts your productivity:</p>
            <ul>
                <li>Embrace continuous learning</li>
                <li>Practice mindfulness and meditation</li>
                <li>Set realistic expectations</li>
                <li>Celebrate small wins</li>
                <li>Learn from failures without dwelling on them</li>
            </ul>
            
            <h3>Conclusion</h3>
            <p>True productivity comes from working smarter, not just harder. By implementing these strategies consistently, you can achieve more while maintaining balance in your life.</p>
        `
    },
    {
        id: 5,
        title: "Artificial Intelligence in 2023",
        excerpt: "An overview of the latest advancements in AI and how they're transforming various industries.",
        author: "Michael Brown",
        date: "2023-09-20",
        category: "technology",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        fullContent: `
            <h2>The AI Revolution: 2023 and Beyond</h2>
            <p>Artificial Intelligence has moved from theoretical concept to practical tool, transforming industries and reshaping how we work and live.</p>
            
            <h3>Key AI Advancements in 2023</h3>
            <p>This year has seen remarkable progress in several AI domains:</p>
            <ul>
                <li><strong>Large Language Models:</strong> GPT-4 and similar models achieving human-like text generation</li>
                <li><strong>Generative AI:</strong> Creating original content including images, music, and code</li>
                <li><strong>Computer Vision:</strong> Advanced image and video analysis capabilities</li>
                <li><strong>Reinforcement Learning:</strong> AI systems that learn through trial and error</li>
                <li><strong>Edge AI:</strong> Running AI models on local devices for faster response</li>
            </ul>
            
            <h3>Industry Transformations</h3>
            <p>AI is revolutionizing multiple sectors:</p>
            <ul>
                <li><strong>Healthcare:</strong> Diagnostic assistance, drug discovery, and personalized treatment</li>
                <li><strong>Finance:</strong> Fraud detection, algorithmic trading, and risk assessment</li>
                <li><strong>Manufacturing:</strong> Predictive maintenance, quality control, and supply chain optimization</li>
                <li><strong>Education:</strong> Personalized learning paths and automated grading</li>
                <li><strong>Creative Industries:</strong> Content generation and artistic collaboration</li>
            </ul>
            
            <h3>Ethical Considerations</h3>
            <p>As AI becomes more powerful, ethical considerations become increasingly important:</p>
            <ul>
                <li>Bias and fairness in AI systems</li>
                <li>Data privacy and security</li>
                <li>Job displacement and workforce transformation</li>
                <li>Transparency and explainability of AI decisions</li>
                <li>Regulatory frameworks and governance</li>
            </ul>
            
            <h3>Future Outlook</h3>
            <p>The future of AI holds incredible potential, from solving complex global challenges to creating new forms of human-AI collaboration.</p>
            
            <h3>Conclusion</h3>
            <p>AI is no longer a futuristic concept but a present reality. Understanding and adapting to these changes is crucial for businesses and individuals alike.</p>
        `
    },
    {
        id: 6,
        title: "Color Theory for Designers",
        excerpt: "Understanding color theory and how to use it effectively in your design projects.",
        author: "Emily Chen",
        date: "2023-09-15",
        category: "design",
        image: "https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        fullContent: `
            <h2>Mastering Color in Design</h2>
            <p>Color is one of the most powerful tools in a designer's arsenal. Understanding color theory can transform good designs into great ones.</p>
            
            <h3>The Color Wheel Fundamentals</h3>
            <p>The color wheel is the foundation of color theory:</p>
            <ul>
                <li><strong>Primary Colors:</strong> Red, blue, yellow - cannot be created by mixing other colors</li>
                <li><strong>Secondary Colors:</strong> Green, orange, purple - created by mixing primary colors</li>
                <li><strong>Tertiary Colors:</strong> Created by mixing primary and secondary colors</li>
                <li><strong>Complementary Colors:</strong> Opposite on the color wheel, create high contrast</li>
                <li><strong>Analogous Colors:</strong> Next to each other on the wheel, create harmony</li>
            </ul>
            
            <h3>Color Psychology</h3>
            <p>Colors evoke specific emotions and associations:</p>
            <ul>
                <li><strong>Red:</strong> Energy, passion, urgency (often used for calls to action)</li>
                <li><strong>Blue:</strong> Trust, calm, professionalism (popular in corporate design)</li>
                <li><strong>Green:</strong> Growth, health, nature (common in environmental and health brands)</li>
                <li><strong>Yellow:</strong> Optimism, attention, warmth (use sparingly for highlights)</li>
                <li><strong>Purple:</strong> Luxury, creativity, wisdom (often used in beauty and creative industries)</li>
            </ul>
            
            <h3>Creating Effective Color Palettes</h3>
            <p>Follow these principles for successful color schemes:</p>
            <ul>
                <li>Start with a dominant color that represents your brand</li>
                <li>Choose 1-2 accent colors for contrast and emphasis</li>
                <li>Include neutral colors (black, white, gray) for balance</li>
                <li>Ensure sufficient contrast for accessibility</li>
                <li>Test colors in different contexts and lighting</li>
            </ul>
            
            <h3>Practical Application Tips</h3>
            <p>When applying color theory in your projects:</p>
            <ol>
                <li>Use the 60-30-10 rule (60% dominant, 30% secondary, 10% accent)</li>
                <li>Consider cultural differences in color perception</li>
                <li>Test for color blindness accessibility</li>
                <li>Use color to guide user attention and create hierarchy</li>
                <li>Maintain consistency across all brand touchpoints</li>
            </ol>
            
            <h3>Conclusion</h3>
            <p>Mastering color theory enables designers to create more effective, emotionally resonant, and accessible designs. Color is not just decoration - it's communication.</p>
        `
    }
];

// DOM Elements
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
const themeToggle = document.getElementById('themeToggle');
const blogGrid = document.getElementById('blogGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const newsletterForm = document.getElementById('newsletterForm');

// Mobile Navigation Toggle
if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        navToggle.innerHTML = mainNav.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('nav') && !e.target.closest('.nav-toggle') && mainNav.classList.contains('active')) {
            mainNav.classList.remove('active');
            navToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
}

// Dark Mode Toggle
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        themeToggle.innerHTML = document.body.classList.contains('dark-mode') 
            ? '<i class="fas fa-sun"></i>' 
            : '<i class="fas fa-moon"></i>';
        
        // Save preference to localStorage
        localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    });

    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

// Format date function
function formatDate(dateString) {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Render blog posts
// Render blog posts with working "Read More" links
function renderBlogPosts(posts, limit = null) {
    if (!blogGrid) return;
    
    const postsToRender = limit ? posts.slice(0, limit) : posts;
    
    blogGrid.innerHTML = postsToRender.map(post => `
        <article class="blog-card" data-category="${post.category}">
            <div class="blog-img">
                <img src="${post.image}" alt="${post.title}">
            </div>
            <div class="blog-content">
                <span class="blog-category">${post.category.charAt(0).toUpperCase() + post.category.slice(1)}</span>
                <h3>${post.title}</h3>
                <div class="blog-meta">
                    <span>By ${post.author}</span>
                    <span>${formatDate(post.date)}</span>
                </div>
                <p>${post.excerpt}</p>
                <a href="blog-post.html?id=${post.id}" class="btn btn-outline read-more-btn" data-post-id="${post.id}">Read More</a>
            </div>
        </article>
    `).join('');
}

// Filter blog posts
function filterBlogPosts(category) {
    const filteredPosts = category === 'all' 
        ? blogPosts 
        : blogPosts.filter(post => post.category === category);
    
    renderBlogPosts(filteredPosts, postsToShow);
    updateLoadMoreButton();
}

// Initialize blog posts
let postsToShow = 3;
if (blogGrid) {
    renderBlogPosts(blogPosts, postsToShow);
}

// Filter button event listeners
if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter posts
            const filter = button.getAttribute('data-filter');
            filterBlogPosts(filter);
        });
    });
}

// Load more functionality
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        postsToShow += 3;
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        filterBlogPosts(activeFilter);
    });
}

// Update load more button visibility
function updateLoadMoreButton() {
    if (!loadMoreBtn) return;
    
    const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
    const filteredPosts = activeFilter === 'all' 
        ? blogPosts 
        : blogPosts.filter(post => post.category === activeFilter);
    
    if (postsToShow >= filteredPosts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-block';
    }
}

// Initialize load more button
if (loadMoreBtn) {
    updateLoadMoreButton();
}

// Countdown Timer - Fixed Version
function updateCountdown() {
    const now = new Date();
    
    // Set target date to 7 days from now at a specific time (e.g., end of day)
    const targetDate = new Date();
    targetDate.setDate(now.getDate() + 7);
    targetDate.setHours(23, 59, 59, 999); // Set to end of the day
    
    const timeRemaining = targetDate - now;
    
    // Calculate time units
    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
    
    // Update DOM elements if they exist
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    if (daysElement) daysElement.textContent = days.toString().padStart(2, '0');
    if (hoursElement) hoursElement.textContent = hours.toString().padStart(2, '0');
    if (minutesElement) minutesElement.textContent = minutes.toString().padStart(2, '0');
    if (secondsElement) secondsElement.textContent = seconds.toString().padStart(2, '0');
    
    // If countdown is finished
    if (timeRemaining < 0) {
        if (daysElement) daysElement.textContent = '00';
        if (hoursElement) hoursElement.textContent = '00';
        if (minutesElement) minutesElement.textContent = '00';
        if (secondsElement) secondsElement.textContent = '00';
        
        // Optional: Stop the timer when finished
        clearInterval(countdownInterval);
    }
}

// Initialize and update countdown every second
let countdownInterval;
function initializeCountdown() {
    const countdownTimer = document.getElementById('countdownTimer');
    if (countdownTimer) {
        // Update immediately
        updateCountdown();
        // Then update every second
        countdownInterval = setInterval(updateCountdown, 1000);
    }
}

// Newsletter Form Submission
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('newsletterName').value;
        const email = document.getElementById('newsletterEmail').value;
        
        // Simple validation
        if (name && email) {
            // Simulate API call
            setTimeout(() => {
                alert(`Thank you, ${name}! You've been subscribed to our newsletter.`);
                newsletterForm.reset();
            }, 500);
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (mainNav && mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                if (navToggle) {
                    navToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            }
        }
    });
});

// Handle navigation between pages
function handleNavigation() {
    // Check if we're on the contact page
    if (window.location.pathname.includes('contact.html')) {
        // Update active navigation link
        document.querySelectorAll('nav a').forEach(link => {
            if (link.getAttribute('href') === 'contact.html') {
                link.style.color = 'var(--primary-color)';
                link.style.fontWeight = '600';
            }
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    handleNavigation();
    initializeCountdown(); // Initialize the countdown timer
});