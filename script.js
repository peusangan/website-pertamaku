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