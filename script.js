// script.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 2. Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                // Offset for fixed navbar
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 3. Frontend Form Submission Mockup
    const form = document.getElementById('registrationForm');
    const formStatus = document.getElementById('formStatus');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual form submission for now
            
            // Collect data (for potential backend connection later)
            const formData = {
                nombre: document.getElementById('nombre').value,
                email: document.getElementById('email').value,
                telefono: document.getElementById('telefono').value,
                profesion: document.getElementById('profesion').value
            };
            
            // Log to console for the backend dev
            console.log("Datos del formulario capturados (Frontend):", formData);

            // Show success message and reset form
            formStatus.classList.remove('d-none');
            formStatus.classList.add('animate-fade-in');
            form.reset();

            // Hide message after 5 seconds
            setTimeout(() => {
                formStatus.classList.add('d-none');
                formStatus.classList.remove('animate-fade-in');
            }, 5000);
        });
    }

    // 4. Presentation Mode Navigation
    if (document.documentElement.classList.contains('presentation-mode')) {
        const slides = document.querySelectorAll('.slide');
        let currentSlideIndex = 0;

        const scrollToSlide = (index) => {
            if (index >= 0 && index < slides.length) {
                slides[index].scrollIntoView({ behavior: 'smooth' });
                currentSlideIndex = index;
            }
        };

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
                e.preventDefault();
                scrollToSlide(currentSlideIndex + 1);
            } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
                e.preventDefault();
                scrollToSlide(currentSlideIndex - 1);
            }
        });

        // Button navigation
        const btnNext = document.getElementById('btnNextSlide');
        const btnPrev = document.getElementById('btnPrevSlide');
        
        if(btnNext) {
            btnNext.addEventListener('click', () => scrollToSlide(currentSlideIndex + 1));
        }
        if(btnPrev) {
            btnPrev.addEventListener('click', () => scrollToSlide(currentSlideIndex - 1));
        }

        // Update current index based on scroll position (in case user scrolls manually)
        let isScrolling;
        window.addEventListener('scroll', () => {
            window.clearTimeout(isScrolling);
            isScrolling = setTimeout(() => {
                const scrollPosition = window.scrollY;
                const windowHeight = window.innerHeight;
                currentSlideIndex = Math.round(scrollPosition / windowHeight);
            }, 150);
        });
    }
});
