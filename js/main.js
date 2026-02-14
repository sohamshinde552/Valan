// ===================================
// MAIN JAVASCRIPT - VALENTINE'S WEBSITE
// ===================================

// ===================================
// NAVIGATION
// ===================================

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active link based on scroll position
        updateActiveLink();
    });

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scroll and close mobile menu
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                // Calculate offset for fixed navbar
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }

            // Close mobile menu
            navMenu.classList.remove('active');

            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Update active link based on scroll position
    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const navbarHeight = navbar.offsetHeight;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navbarHeight - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            const scrollPosition = window.scrollY;

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                const targetId = '#' + section.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === targetId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

// ===================================
// MUSIC PLAYER
// ===================================

function initMusicPlayer() {
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = musicToggle.querySelector('.music-icon');
    const playerPlayPause = document.getElementById('playerPlayPause');
    const playIcon = playerPlayPause.querySelector('.play-icon');
    const volumeSlider = document.getElementById('volumeSlider');
    const waveform = document.getElementById('waveform');

    let isPlaying = false;

    // Set initial volume
    if (bgMusic) {
        bgMusic.volume = 0.5;
        bgMusic.muted = true; // Start muted
    }

    // Music toggle button
    if (musicToggle && bgMusic) {
        musicToggle.addEventListener('click', () => {
            if (bgMusic.muted) {
                bgMusic.muted = false;
                bgMusic.play();
                musicIcon.textContent = '🔊';
                isPlaying = true;
                waveform.classList.remove('paused');
                playIcon.textContent = '⏸️';
            } else {
                bgMusic.muted = true;
                bgMusic.pause();
                musicIcon.textContent = '🔇';
                isPlaying = false;
                waveform.classList.add('paused');
                playIcon.textContent = '▶️';
            }
        });
    }

    // Player play/pause
    if (playerPlayPause && bgMusic) {
        playerPlayPause.addEventListener('click', () => {
            if (isPlaying) {
                bgMusic.pause();
                playIcon.textContent = '▶️';
                waveform.classList.add('paused');
                isPlaying = false;
            } else {
                bgMusic.muted = false;
                bgMusic.play();
                playIcon.textContent = '⏸️';
                waveform.classList.remove('paused');
                musicIcon.textContent = '🔊';
                isPlaying = true;
            }
        });
    }

    // Volume control
    if (volumeSlider && bgMusic) {
        volumeSlider.addEventListener('input', (e) => {
            bgMusic.volume = e.target.value / 100;
        });
    }
}

// ===================================
// GALLERY - DYNAMIC LOADING
// ===================================

let galleryData = [];
let currentGalleryIndex = 0;

// Dynamic gallery data loading from memories folder
async function loadGalleryData() {
    const memoriesFolder = 'assets/memories/';
    const fallbackFolder = 'assets/images/gallery/';

    // List of potential image files
    const imageFiles = [
        'photo7.jpg', 'photo8.jpg', 'photo9.jpg',
        'photo10.jpg', 'photo11.jpg', 'photo12.jpg',
        'photo13.jpg', 'photo14.jpg', 'photo15.jpg',
        'photo16.jpg'
    ];

    const loadedImages = [];

    // Try memories folder first, then fallback to gallery folder
    for (let i = 0; i < imageFiles.length; i++) {
        const memoriesPath = memoriesFolder + imageFiles[i];
        const fallbackPath = fallbackFolder + imageFiles[i];

        // Check memories folder first
        const memoriesExists = await checkImageExists(memoriesPath);

        if (memoriesExists) {
            loadedImages.push({
                image: memoriesPath,
                date: `Memory ${i + 1}`,
                location: 'Our Special Moment',
                caption: 'A beautiful memory we created together ❤️'
            });
        } else {
            // Fallback to gallery folder
            const fallbackExists = await checkImageExists(fallbackPath);
            if (fallbackExists) {
                loadedImages.push({
                    image: fallbackPath,
                    date: getDateForImage(i),
                    location: getLocationForImage(i),
                    caption: getCaptionForImage(i)
                });
            }
        }
    }

    return loadedImages;
}

function checkImageExists(url) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = url;
    });
}

// Helper functions for fallback data
function getDateForImage(index) {
    const dates = [
        'January 15, 2024', 'February 14, 2024', 'March 20, 2024',
        'April 10, 2024', 'May 5, 2024', 'June 22, 2024',
        'July 8, 2024', 'August 19, 2024', 'September 3, 2024',
        'October 12, 2024', 'November 25, 2024', 'December 31, 2024'
    ];
    return dates[index] || `Memory ${index + 1}`;
}

function getLocationForImage(index) {
    const locations = [
        'Coffee Shop', 'Beach Sunset', 'City Park',
        'Mountain Trip', 'Home', 'Concert',
        'Restaurant', 'Garden', 'Museum',
        'Lake', 'Downtown', 'Countryside'
    ];
    return locations[index] || 'Our Special Place';
}

function getCaptionForImage(index) {
    const captions = [
        'Our first coffee date. I was so nervous, but your smile made everything perfect.',
        'Watching the sunset together, I knew I wanted to spend every sunset with you.',
        'Dancing in the rain, laughing like children. Pure magic.',
        'Our adventure to the mountains. Every journey with you is my favorite.',
        'Cozy nights at home, just us. Sometimes the simplest moments are the most beautiful.',
        'Our song playing live. I held you close and never wanted to let go.',
        'A perfect evening filled with laughter and love.',
        'Walking hand in hand, talking about our dreams.',
        'Discovering new places, creating new memories.',
        'Peaceful moments by the water, just you and me.',
        'Exploring the city lights together.',
        'Finding beauty in the simple things, together.'
    ];
    return captions[index] || 'A beautiful memory we created together ❤️';
}

async function initGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;

    // Load gallery data dynamically
    galleryData = await loadGalleryData();

    if (galleryData.length === 0) {
        galleryGrid.innerHTML = '<p style="text-align:center;color:var(--primary);padding:2rem;">No memories found. Add images to assets/memories/ folder!</p>';
        return;
    }

    // Create gallery items
    galleryData.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.setAttribute('data-aos', 'zoom-in');
        galleryItem.setAttribute('data-aos-delay', Math.min(index * 100, 500));

        galleryItem.innerHTML = `
            <div class="gallery-image">
                <img src="${item.image}" alt="${item.location}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300/FFD6E0/FF4D6D?text=Memory+${index + 1}'">
            </div>
            <div class="gallery-info">
                <div class="gallery-date">${item.date}</div>
            </div>
        `;

        galleryItem.addEventListener('click', () => openGalleryModal(index));
        galleryGrid.appendChild(galleryItem);
    });

    // Refresh AOS after adding elements
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }

    // Modal controls
    const modalClose = document.getElementById('modalClose');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const modalPrev = document.getElementById('modalPrev');
    const modalNext = document.getElementById('modalNext');

    if (modalClose) modalClose.addEventListener('click', closeGalleryModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeGalleryModal);
    if (modalPrev) modalPrev.addEventListener('click', () => navigateGallery(-1));
    if (modalNext) modalNext.addEventListener('click', () => navigateGallery(1));

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('galleryModal');
        if (modal && modal.classList.contains('active')) {
            if (e.key === 'Escape') closeGalleryModal();
            if (e.key === 'ArrowLeft') navigateGallery(-1);
            if (e.key === 'ArrowRight') navigateGallery(1);
        }
    });
}

function openGalleryModal(index) {
    currentGalleryIndex = index;
    const modal = document.getElementById('galleryModal');
    const modalImage = document.getElementById('modalImage');
    const modalDate = document.getElementById('modalDate');
    const modalLocation = document.getElementById('modalLocation');
    const modalCaption = document.getElementById('modalCaption');

    const item = galleryData[index];

    modalImage.src = item.image;
    modalImage.onerror = () => {
        modalImage.src = `https://via.placeholder.com/800x600/FFD6E0/FF4D6D?text=Memory+${index + 1}`;
    };
    modalDate.textContent = item.date;
    modalLocation.textContent = item.location;
    modalCaption.textContent = item.caption;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeGalleryModal() {
    const modal = document.getElementById('galleryModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function navigateGallery(direction) {
    currentGalleryIndex += direction;

    if (currentGalleryIndex < 0) {
        currentGalleryIndex = galleryData.length - 1;
    } else if (currentGalleryIndex >= galleryData.length) {
        currentGalleryIndex = 0;
    }

    openGalleryModal(currentGalleryIndex);
}

// ===================================
// LOVE LETTER
// ===================================

const loveLetterText = `My Dearest Love,

Words cannot fully express the depth of my feelings for you, but I'll try my best. From the moment you entered my life, everything changed. You brought color to my world, music to my silence, and joy to my heart.

Every day with you is a gift I treasure. Your smile brightens my darkest days, your laugh is my favorite sound, and your presence is my greatest comfort. You've shown me what true love means – it's in the little moments, the quiet conversations, the shared dreams, and the unwavering support.

I love the way you see the world, with such kindness and wonder. I love how you make me want to be a better person. I love your strength, your compassion, and the way you make everyone around you feel special.

Thank you for choosing me, for believing in us, and for making every ordinary moment extraordinary. You are my best friend, my partner, my everything.

I promise to love you fiercely and gently, to support your dreams, to make you laugh, to hold you when you cry, and to cherish every moment we share together.

You are my today and all of my tomorrows. I love you more than words can say, and I will spend the rest of my life showing you just how much.`;

function initLoveLetter() {
    const envelope = document.getElementById('envelope');
    const envelopeContainer = document.getElementById('envelopeContainer');
    const letterContent = document.getElementById('letterContent');
    const letterText = document.getElementById('letterText');
    const letterClose = document.getElementById('letterClose');

    if (envelope) {
        envelope.addEventListener('click', () => {
            envelope.classList.add('open');

            setTimeout(() => {
                envelopeContainer.style.display = 'none';
                letterContent.classList.remove('hidden');

                // Typing effect
                typeLetterText(letterText, loveLetterText);
            }, 800);
        });
    }

    if (letterClose) {
        letterClose.addEventListener('click', () => {
            letterContent.classList.add('hidden');
            envelopeContainer.style.display = 'block';
            envelope.classList.remove('open');
            letterText.textContent = '';
        });
    }
}

function typeLetterText(element, text) {
    let index = 0;
    element.textContent = '';

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, 20);
        }
    }

    type();
}

// ===================================
// REASONS WHY I LOVE YOU
// ===================================

const loveReasons = [
    "Your smile lights up my entire world",
    "The way you laugh at my silly jokes",
    "How you make me feel safe and loved",
    "Your kindness towards everyone you meet",
    "The way you hold my hand",
    "Your beautiful eyes that I could get lost in forever",
    "How you believe in me even when I don't believe in myself",
    "Your passion for the things you love",
    "The way you make ordinary moments magical",
    "Your strength and resilience",
    "How you listen to me when I need to talk",
    "Your adorable quirks and habits",
    "The way you care for others",
    "How you make me want to be a better person",
    "Your incredible sense of humor",
    "The way you understand me without words",
    "Your warm hugs that feel like home",
    "How you support my dreams",
    "Your beautiful heart",
    "The way you make me feel special",
    "Your intelligence and wisdom",
    "How you see beauty in everything",
    "The way you dance, even when no one's watching",
    "Your courage to be yourself",
    "How you make me laugh until my sides hurt",
    "Your gentle touch",
    "The way you inspire me every day",
    "Your compassion and empathy",
    "How you make every day an adventure",
    "Simply because you're you, and that's more than enough"
];

let usedReasons = [];

function initReasons() {
    const reasonBtn = document.getElementById('reasonBtn');
    const reasonText = document.getElementById('reasonText');

    if (reasonBtn && reasonText) {
        reasonBtn.addEventListener('click', () => {
            // Reset if all reasons have been shown
            if (usedReasons.length === loveReasons.length) {
                usedReasons = [];
            }

            // Get unused reason
            let availableReasons = loveReasons.filter((_, index) => !usedReasons.includes(index));
            let randomIndex = Math.floor(Math.random() * availableReasons.length);
            let selectedReason = availableReasons[randomIndex];
            let originalIndex = loveReasons.indexOf(selectedReason);

            usedReasons.push(originalIndex);

            // Animate reason change
            reasonText.style.opacity = '0';
            reasonText.style.transform = 'translateY(20px)';

            setTimeout(() => {
                reasonText.textContent = selectedReason;
                reasonText.style.opacity = '1';
                reasonText.style.transform = 'translateY(0)';
            }, 300);

            // Create floating hearts
            createReasonHearts(reasonBtn);
        });
    }
}

function createReasonHearts(button) {
    const rect = button.getBoundingClientRect();

    for (let i = 0; i < 3; i++) {
        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = rect.left + rect.width / 2 + 'px';
        heart.style.top = rect.top + 'px';
        heart.style.fontSize = '2rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.transition = 'all 1s ease-out';

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.transform = `translate(${(Math.random() - 0.5) * 200}px, -100px)`;
            heart.style.opacity = '0';
        }, 10);

        setTimeout(() => {
            heart.remove();
        }, 1000);
    }
}

// ===================================
// PROPOSAL SECTION
// ===================================

function initProposal() {
    const btnYes = document.getElementById('btnYes');
    const btnNo = document.getElementById('btnNo');
    const proposalSuccess = document.getElementById('proposalSuccess');

    if (btnYes) {
        btnYes.addEventListener('click', () => {
            proposalSuccess.classList.remove('hidden');

            // Trigger confetti and fireworks
            if (typeof triggerConfetti === 'function') {
                triggerConfetti();
            }

            setTimeout(() => {
                if (typeof triggerFireworks === 'function') {
                    triggerFireworks();
                }
            }, 500);
        });
    }

    if (btnNo) {
        // Both buttons now say yes, so both trigger the success message
        btnNo.addEventListener('click', (e) => {
            e.preventDefault();
            const proposalContent = document.querySelector('.proposal-content');
            const proposalSuccess = document.getElementById('proposalSuccess');

            if (proposalContent && proposalSuccess) {
                proposalContent.classList.add('hidden');
                proposalSuccess.classList.remove('hidden');
                triggerFireworks();
            }
        });
    }
}

// ===================================
// EASTER EGG
// ===================================

function initEasterEgg() {
    const easterEgg = document.getElementById('easterEgg');
    const easterEggClose = document.getElementById('easterEggClose');
    const sequence = ['l', 'o', 'v', 'e'];
    let currentIndex = 0;
    let lastKeyTime = 0;

    document.addEventListener('keydown', (e) => {
        const now = Date.now();

        // Reset if more than 2 seconds between keys
        if (now - lastKeyTime > 2000) {
            currentIndex = 0;
        }

        lastKeyTime = now;

        if (e.key.toLowerCase() === sequence[currentIndex]) {
            currentIndex++;

            if (currentIndex === sequence.length) {
                easterEgg.classList.remove('hidden');
                currentIndex = 0;
            }
        } else {
            currentIndex = 0;
        }
    });

    if (easterEggClose) {
        easterEggClose.addEventListener('click', () => {
            easterEgg.classList.add('hidden');
        });
    }
}

// ===================================
// INITIALIZE ALL
// ===================================

function initAll() {
    initNavigation();
    initMusicPlayer();
    initGallery();
    initLoveLetter();
    initReasons();
    initProposal();
    initEasterEgg();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
} else {
    initAll();
}
