// DOM Elements for Contact Form
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const termsInput = document.getElementById('terms');
const submitBtn = document.getElementById('submitBtn');

// Error Elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const termsError = document.getElementById('termsError');

// Form Validation Functions
function validateName() {
    const name = nameInput.value.trim();
    if (name.length < 3) {
        nameError.style.display = 'block';
        nameInput.parentElement.classList.add('invalid');
        return false;
    } else {
        nameError.style.display = 'none';
        nameInput.parentElement.classList.remove('invalid');
        nameInput.parentElement.classList.add('valid');
        return true;
    }
}

function validateEmail() {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
        emailError.style.display = 'block';
        emailInput.parentElement.classList.add('invalid');
        return false;
    } else {
        emailError.style.display = 'none';
        emailInput.parentElement.classList.remove('invalid');
        emailInput.parentElement.classList.add('valid');
        return true;
    }
}

function validateMessage() {
    const message = messageInput.value.trim();
    if (message.length < 10) {
        messageError.style.display = 'block';
        messageInput.parentElement.classList.add('invalid');
        return false;
    } else {
        messageError.style.display = 'none';
        messageInput.parentElement.classList.remove('invalid');
        messageInput.parentElement.classList.add('valid');
        return true;
    }
}

function validateTerms() {
    if (!termsInput.checked) {
        termsError.style.display = 'block';
        termsInput.parentElement.classList.add('invalid');
        return false;
    } else {
        termsError.style.display = 'none';
        termsInput.parentElement.classList.remove('invalid');
        termsInput.parentElement.classList.add('valid');
        return true;
    }
}

function validateForm() {
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();
    const isTermsValid = validateTerms();
    
    return isNameValid && isEmailValid && isMessageValid && isTermsValid;
}

// Real-time Validation
nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
messageInput.addEventListener('input', validateMessage);
termsInput.addEventListener('change', validateTerms);

// Form Submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateForm()) {
        // Disable submit button
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        // Simulate form submission
        setTimeout(() => {
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
            
            // Remove validation classes
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('valid', 'invalid');
            });
        }, 2000);
    }
});

// Initialize mobile navigation and dark mode (reuse from main script)
document.addEventListener('DOMContentLoaded', function() {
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
                    navToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            }
        });
    });
});