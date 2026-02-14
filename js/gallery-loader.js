// ===================================
// DYNAMIC GALLERY LOADER
// Automatically loads all images from assets/memories/
// ===================================

async function loadMemoriesFromFolder() {
    const memoriesFolder = 'assets/memories/';

    // List of image files to load (auto-detected or manually specified)
    // Since we can't use fs in browser, we'll use a manifest approach
    const imageFiles = [
        'photo7.jpg',
        'photo8.jpg',
        'photo9.jpg',
        'photo10.jpg',
        'photo11.jpg',
        'photo12.jpg',
        'photo13.jpg',
        'photo14.jpg',
        'photo15.jpg',
        'photo16.jpg'
    ];

    const galleryData = [];

    // Try to load each image
    for (let i = 0; i < imageFiles.length; i++) {
        const imagePath = memoriesFolder + imageFiles[i];

        // Check if image exists by trying to load it
        const imageExists = await checkImageExists(imagePath);

        if (imageExists) {
            galleryData.push({
                image: imagePath,
                date: `Memory ${i + 1}`,
                location: 'Our Special Moment',
                caption: 'A beautiful memory we created together ❤️'
            });
        }
    }

    return galleryData;
}

function checkImageExists(url) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = url;
    });
}

// Alternative: Scan for images dynamically (requires server-side support)
async function scanMemoriesFolder() {
    try {
        // This approach works if you have a server endpoint that lists files
        const response = await fetch('assets/memories/');
        const text = await response.text();

        // Parse HTML directory listing (if available)
        const parser = new DOMParser();
        const doc = parser.parseFromString(text, 'text/html');
        const links = doc.querySelectorAll('a');

        const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
        const images = [];

        links.forEach(link => {
            const href = link.getAttribute('href');
            if (href && imageExtensions.some(ext => href.toLowerCase().endsWith(ext))) {
                images.push('assets/memories/' + href);
            }
        });

        return images;
    } catch (error) {
        console.log('Directory listing not available, using fallback method');
        return null;
    }
}

// Export for use in main.js
window.loadMemoriesFromFolder = loadMemoriesFromFolder;
window.scanMemoriesFolder = scanMemoriesFolder;
