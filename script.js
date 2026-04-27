document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Logic
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Sticky Header Logic
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Tab System Logic
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Update buttons
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tabId) {
                    content.classList.add('active');
                }
            });
        });
    });

    // 4. Testimonial Carousel
    const slides = document.querySelectorAll('.testimonial-slide');
    let currentSlide = 0;

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    setInterval(nextSlide, 5000); // Change slide every 5 seconds

    // 5. Parallax Effect (Soft)
    window.addEventListener('scroll', () => {
        const heroImage = document.getElementById('hero-image');
        let scrollValue = window.scrollY;
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrollValue * 0.4}px)`;
        }
    });

    // 6. Form Validation
    const form = document.getElementById('bakery-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            
            const inputs = form.querySelectorAll('input, textarea');
            
            inputs.forEach(input => {
                const errorSpan = input.nextElementSibling;
                
                if (!input.value.trim()) {
                    isValid = false;
                    errorSpan.style.display = 'block';
                    input.style.borderColor = '#d9534f';
                } else if (input.type === 'email' && !validateEmail(input.value)) {
                    isValid = false;
                    errorSpan.textContent = 'Introduce un email válido.';
                    errorSpan.style.display = 'block';
                    input.style.borderColor = '#d9534f';
                } else {
                    errorSpan.style.display = 'none';
                    input.style.borderColor = 'transparent';
                }
            });

            if (isValid) {
                const submitBtn = form.querySelector('button');
                submitBtn.textContent = '¡Mensaje Enviado!';
                submitBtn.style.background = '#25D366';
                form.reset();
                setTimeout(() => {
                    submitBtn.textContent = 'Enviar Consulta';
                    submitBtn.style.background = 'var(--accent-color)';
                }, 3000);
            }
        });
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});
