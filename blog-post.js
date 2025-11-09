// Blog Post Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Get blog post ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const postId = parseInt(urlParams.get('id'));
    
    // Get the blog post content container
    const blogPostContent = document.getElementById('blogPostContent');
    
    // Sample blog data (same as in script.js)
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
        // ... include all other blog posts with their full content
        // (Copy the full blogPosts array from the updated script.js here)
    ];

    // Find the blog post by ID
    const post = blogPosts.find(p => p.id === postId);

    if (post) {
        // Format date
        function formatDate(dateString) {
            const options = { day: 'numeric', month: 'long', year: 'numeric' };
            return new Date(dateString).toLocaleDateString('en-US', options);
        }

        // Render the blog post
        blogPostContent.innerHTML = `
            <a href="index.html#blog" class="back-to-blog">
                <i class="fas fa-arrow-left"></i> Back to All Articles
            </a>
            
            <article class="blog-post">
                <div class="blog-post-header">
                    <span class="blog-category">${post.category.charAt(0).toUpperCase() + post.category.slice(1)}</span>
                    <h1>${post.title}</h1>
                    <div class="blog-post-meta">
                        <span>By ${post.author}</span>
                        <span>${formatDate(post.date)}</span>
                    </div>
                </div>
                
                <img src="${post.image}" alt="${post.title}" class="blog-post-image">
                
                <div class="blog-post-content">
                    ${post.fullContent}
                </div>
                
                <div style="margin-top: 3rem; padding-top: 2rem; border-top: 1px solid var(--border-color);">
                    <a href="index.html#blog" class="back-to-blog">
                        <i class="fas fa-arrow-left"></i> Back to All Articles
                    </a>
                </div>
            </article>
        `;
        
        // Update page title
        document.title = `${post.title} - BlogSpace`;
    } else {
        // Post not found
        blogPostContent.innerHTML = `
            <div class="error">
                <i class="fas fa-exclamation-triangle fa-2x"></i>
                <h2>Blog Post Not Found</h2>
                <p>The blog post you're looking for doesn't exist or has been moved.</p>
                <a href="index.html#blog" class="btn" style="margin-top: 1rem;">Back to Blog</a>
            </div>
        `;
    }

    // Initialize mobile navigation and dark mode
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    const themeToggle = document.getElementById('themeToggle');
    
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
            
            localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
        });

        // Check for saved dark mode preference
        if (localStorage.getItem('darkMode') === 'true') {
            document.body.classList.add('dark-mode');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }
});