// Smooth Scroll untuk Navigation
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

// Form Submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Ambil data form
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;
    
    // Validasi sederhana
    if (name && email && message) {
        alert(`Terima kasih ${name}! Pesan Anda telah dikirim.`);
        this.reset(); // Reset form
    } else {
        alert('Harap isi semua field!');
    }
});

// Animasi Scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('header');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(44, 62, 80, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = '#2c3e50';
        navbar.style.boxShadow = 'none';
    }
});

// Tambahkan efek ketik pada hero text
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    typing();
}

// Jalankan ketika halaman loaded
window.addEventListener('load', function() {
    const heroText = document.querySelector('.hero-content h1');
    const originalText = heroText.innerHTML;
    
    // Reset untuk efek ketik
    heroText.innerHTML = '';
    
    // Mulai efek ketik setelah delay
    setTimeout(() => {
        typeWriter(heroText, originalText, 100);
    }, 500);
});

// SCROLL ANIMATIONS
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll, .animate-fade-left, .animate-fade-right, .stagger-animate');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Remove observer after animation
                if (!entry.target.classList.contains('stagger-animate')) {
                    observer.unobserve(entry.target);
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// NAVBAR SCROLL EFFECT
function initNavbarScroll() {
    const header = document.querySelector('header');
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    
    const progressContainer = document.createElement('div');
    progressContainer.className = 'progress-container';
    progressContainer.appendChild(progressBar);
    
    document.body.appendChild(progressContainer);
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const height = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrolled / height) * 100;
        
        progressBar.style.width = progress + '%';
        
        if (scrolled > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// CUSTOM CURSOR (optional)
function initCustomCursor() {
    if (window.matchMedia('(pointer: fine)').matches) { // Only for devices with fine pointer
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        
        const cursorFollower = document.createElement('div');
        cursorFollower.className = 'custom-cursor-follower';
        
        document.body.appendChild(cursor);
        document.body.appendChild(cursorFollower);
        
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 100);
        });
        
        // Cursor effects on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .gallery-item, .portfolio-item, input, textarea');
        
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
                cursorFollower.style.transform = 'scale(1.2)';
                cursor.style.background = 'rgba(231, 76, 60, 0.8)';
            });
            
            element.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursorFollower.style.transform = 'scale(1)';
                cursor.style.background = 'rgba(52, 152, 219, 0.5)';
            });
        });
    }
}

// FORM LOADING ANIMATION
function initFormAnimations() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.submit-btn');
            submitBtn.classList.add('loading');
            
            // Simulate form submission
            setTimeout(() => {
                submitBtn.classList.remove('loading');
                alert('Pesan berhasil dikirim! Terima kasih 😊');
                this.reset();
            }, 2000);
        });
    }
}

// TYPEWRITER EFFECT
function initTypewriter() {
    const heroTitle = document.querySelector('.hero-content h1');
    if (heroTitle) {
        const text = heroTitle.innerHTML;
        heroTitle.innerHTML = '';
        heroTitle.classList.add('typewriter');
        
        setTimeout(() => {
            heroTitle.innerHTML = text;
            heroTitle.style.animation = 'none';
            heroTitle.style.borderRight = 'none';
        }, 3000);
    }
}

// PARALLAX EFFECT
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.float-circle');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            element.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
        });
    });
}

// UPDATE DOMContentLoaded EVENT
document.addEventListener('DOMContentLoaded', function() {
    initDarkMode();
    initImageGallery();
    initScrollAnimations();
    initNavbarScroll();
    initFormAnimations();
    initTypewriter();
    initParallax();
    
    // Optional: Uncomment jika mau pakai custom cursor
    // initCustomCursor();
});

// PAGE LOAD ANIMATION
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// IMAGE GALLERY FUNCTIONALITY
function initImageGallery() {
    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Filter gallery items
            galleryItems.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'block';
                } else {
                    const itemCategory = item.getAttribute('data-category');
                    if (itemCategory === filterValue) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                }
            });
            
            // Add animation to filtered items
            setTimeout(() => {
                galleryItems.forEach(item => {
                    if (item.style.display !== 'none') {
                        item.style.animation = 'fadeIn 0.5s ease';
                    }
                });
            }, 50);
        });
    });
    
    // Modal functionality
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const closeModal = document.querySelector('.close-modal');
    
    // Open modal when gallery image is clicked
    document.querySelectorAll('.gallery-image').forEach((image, index) => {
        image.addEventListener('click', function() {
            const item = this.closest('.gallery-item');
            const title = item.querySelector('h3').textContent;
            const description = item.querySelector('p').textContent;
            const img = item.querySelector('img');
            
            if (img.src && !img.src.includes('undefined')) {
                modalImage.src = img.src;
                modalImage.alt = img.alt;
            }
            
            modalTitle.textContent = title;
            modalDescription.textContent = description;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });
    
    // Close modal
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Update DOMContentLoaded event
document.addEventListener('DOMContentLoaded', function() {
    initDarkMode();
    initImageGallery(); // Tambahkan ini
});

// DARK MODE FUNCTIONALITY
function initDarkMode() {
    // Create toggle button
    const darkModeToggle = document.createElement('button');
    darkModeToggle.className = 'dark-mode-toggle';
    darkModeToggle.innerHTML = '🌙 Dark Mode';
    darkModeToggle.id = 'darkModeToggle';
    
    // Add click event
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        
        // Update button text
        this.innerHTML = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
        
        // Save preference to localStorage
        localStorage.setItem('darkMode', isDarkMode);
        
        // Optional: Add animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
    
    // Add button to body
    document.body.appendChild(darkModeToggle);
    
    // Load saved preference
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '☀️ Light Mode';
    }
}

// Initialize dark mode when page loads
document.addEventListener('DOMContentLoaded', function() {
    initDarkMode();
});