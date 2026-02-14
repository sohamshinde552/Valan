// ===================================
// ANIMATIONS WITH GSAP
// ===================================

// Initialize GSAP and ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Initialize AOS with optimized settings
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 800,
        once: false,
        offset: 120,
        delay: 0,
        easing: 'ease-in-out',
        mirror: true,
        anchorPlacement: 'top-bottom'
    });
}

// ===================================
// HERO SECTION ANIMATIONS
// ===================================

function initHeroAnimations() {
    // Typed.js for subtitle
    if (typeof Typed !== 'undefined') {
        const typedElement = document.getElementById('typedText');
        if (typedElement) {
            new Typed('#typedText', {
                strings: [
                    'Every moment with you is my favorite memory.',
                    'You are my today and all of my tomorrows.',
                    'In you, I\'ve found the love of my life.',
                    'Forever isn\'t long enough with you.'
                ],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 2000,
                loop: true,
                showCursor: true,
                cursorChar: '|'
            });
        }
    }

    // Hero button click - heart explosion
    const heroBtn = document.getElementById('heroBtn');
    if (heroBtn) {
        heroBtn.addEventListener('click', () => {
            createHeartExplosion();

            // Smooth scroll to story section
            setTimeout(() => {
                const storySection = document.getElementById('story');
                if (storySection) {
                    const navbar = document.getElementById('navbar');
                    const navbarHeight = navbar ? navbar.offsetHeight : 80;
                    const targetPosition = storySection.offsetTop - navbarHeight - 20;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }, 500);
        });
    }
}

function createHeartExplosion() {
    const colors = ['#FF4D6D', '#FF8FA3', '#FFD6E0'];

    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.fontSize = Math.random() * 30 + 20 + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';

        const angle = (Math.PI * 2 * i) / 30;
        const velocity = Math.random() * 300 + 200;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        document.body.appendChild(heart);

        gsap.to(heart, {
            x: tx,
            y: ty,
            opacity: 0,
            duration: 1.5,
            ease: 'power2.out',
            onComplete: () => heart.remove()
        });
    }
}

// ===================================
// TIMELINE SCROLL ANIMATIONS - ENHANCED
// ===================================

function initTimelineAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');

    // Ensure timeline items are visible initially
    timelineItems.forEach((item) => {
        item.style.opacity = '1';
        item.style.visibility = 'visible';
    });

    timelineItems.forEach((item, index) => {
        const isEven = index % 2 === 0;

        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                end: 'bottom 15%',
                toggleActions: 'play none none reverse',
                markers: false // Set to true for debugging
            },
            x: isEven ? -100 : 100,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
            clearProps: 'all'
        });
    });

    // Refresh ScrollTrigger after setup
    ScrollTrigger.refresh();
}

// ===================================
// FLOATING HEARTS BACKGROUND
// ===================================

function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    if (!container) return;

    // Create 15 floating hearts
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        container.appendChild(heart);
    }
}

// ===================================
// CONFETTI EFFECT
// ===================================

function triggerConfetti() {
    if (typeof confetti === 'undefined') return;

    const duration = 3000;
    const end = Date.now() + duration;

    const colors = ['#FF4D6D', '#FF8FA3', '#FFD6E0', '#FFFFFF'];

    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

// ===================================
// FIREWORKS EFFECT
// ===================================

function triggerFireworks() {
    if (typeof confetti === 'undefined') return;

    const duration = 5000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);

        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#FF4D6D', '#FF8FA3', '#FFD6E0']
        });
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#FF4D6D', '#FF8FA3', '#FFD6E0']
        });
    }, 250);
}

// ===================================
// CUSTOM CURSOR ANIMATION
// ===================================

function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;

        cursorX += dx * 0.2;
        cursorY += dy * 0.2;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Cursor effects on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .gallery-item');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursor.style.borderColor = '#FF4D6D';
        });

        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.borderColor = '#FF4D6D';
        });
    });
}

// ===================================
// HEART TRAIL CURSOR
// ===================================

function createHeartTrail() {
    let lastTime = 0;
    const throttleDelay = 100;

    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTime < throttleDelay) return;
        lastTime = now;

        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.fontSize = '12px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9998';
        heart.style.opacity = '0.6';
        heart.style.transform = 'translate(-50%, -50%)';

        document.body.appendChild(heart);

        gsap.to(heart, {
            y: -50,
            opacity: 0,
            duration: 1,
            ease: 'power2.out',
            onComplete: () => heart.remove()
        });
    });
}

// ===================================
// INITIALIZE ALL ANIMATIONS
// ===================================

function initAllAnimations() {
    initHeroAnimations();
    initTimelineAnimations();
    createFloatingHearts();
    initCustomCursor();

    // Optional: Uncomment for heart trail effect
    // createHeartTrail();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllAnimations);
} else {
    initAllAnimations();
}
