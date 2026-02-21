document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Loading Screen
    const loader = document.getElementById("loader");
    window.addEventListener("load", () => {
        loader.style.opacity = "0";
        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    });

    // 2. Scroll Progress & Sticky Nav & Back to Top
    const scrollProgress = document.getElementById("scroll-progress");
    const navbar = document.getElementById("navbar");
    const backToTopBtn = document.getElementById("back-to-top");

    window.addEventListener("scroll", () => {
        // Scroll Progress
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + "%";

        // Sticky Nav Style
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Back to top visibility
        if (window.scrollY > 500) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    });

    // Back to top click
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 3. Mobile Hamburger Menu
    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobile-menu");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    hamburger.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");
    });

    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
        });
    });

    // 4. Fade-In Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Check if target has counters to animate
                const counters = entry.target.querySelectorAll('.counter');
                if(counters.length > 0) {
                    animateCounters(counters);
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(section => {
        observer.observe(section);
    });

    // 5. Animated Counters
    let countersAnimated = false;
    function animateCounters(counters) {
        if(countersAnimated) return;
        countersAnimated = true;

        counters.forEach(counter => {
            counter.innerText = '0';
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // ms
            const increment = target / (duration / 16); // 60fps

            const updateCounter = () => {
                const current = +counter.innerText.replace(/,/g, '');
                if (current < target) {
                    counter.innerText = Math.ceil(current + increment).toLocaleString();
                    setTimeout(updateCounter, 16);
                } else {
                    counter.innerText = target.toLocaleString(); // format with commas
                }
            };
            updateCounter();
        });
    }

    // 6. Tournament Countdown Timer
    const countdownElement = document.getElementById("countdown");
    // Set target date 3 days from now
    const targetDate = new Date().getTime() + (3 * 24 * 60 * 60 * 1000); 

    const countdownTimer = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            clearInterval(countdownTimer);
            countdownElement.innerHTML = "LIVE NOW";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
        const seconds = Math.floor((distance % (1000 * 60)) / 1000).toString().padStart(2, '0');

        countdownElement.innerHTML = `${days}:${hours}:${minutes}:${seconds}`;
    }, 1000);

    // 7. Contact Form Validation
    const contactForm = document.getElementById("contact-form");
    const formMessage = document.getElementById("form-message");

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Basic validation mock
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        if(name && email && message) {
            // Success state UI changes
            contactForm.innerHTML = `<h3 style="color: var(--neon-blue); text-align: center;">Transmission Received. Welcome to NEXUS, ${name}.</h3>`;
        }
    });

});