# Valentine's Day Website 💕

A beautiful, romantic Valentine's Day website created as a digital gift.

## Features

✨ **8 Interactive Sections:**
- Hero Landing with animated text
- Love Story Timeline
- Memory Gallery with modal
- Interactive Love Quiz
- Love Letter Reveal
- Random Love Reasons Generator
- Music Player
- Proposal Section

🎨 **Design:**
- Soft romantic pink color palette
- Smooth animations with GSAP
- Floating hearts background
- Glassmorphism effects
- Fully responsive design

🎭 **Special Features:**
- Custom cursor animation
- Confetti & fireworks effects
- Easter egg (press L-O-V-E keys)
- Smooth scroll navigation
- Mobile-friendly

## Setup Instructions

### 1. Add Your Music
Place your romantic music file (MP3 format) in:
```
assets/music/romantic-song.mp3
```

### 2. Customize Content
Edit the following in the files:

**Personal Details:**
- Her name (currently "My Love")
- Timeline dates and captions
- Love letter text
- Quiz questions and answers
- Love reasons

**Replace Placeholder Images:**
- Timeline images: `assets/images/timeline/`
- Gallery photos: `assets/images/gallery/`

### 3. Run Locally

**Option 1: Python**
```bash
python3 -m http.server 8000
```

**Option 2: Node.js**
```bash
npx serve .
```

Then open: `http://localhost:8000`

## File Structure

```
Valantine/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles
├── js/
│   ├── main.js         # Main functionality
│   ├── animations.js   # GSAP animations
│   └── quiz.js         # Quiz logic
└── assets/
    ├── images/
    │   ├── timeline/   # Timeline photos
    │   └── gallery/    # Gallery photos
    └── music/
        └── romantic-song.mp3  # Your music file
```

## Customization Guide

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary: #FF4D6D;
    --secondary: #FF8FA3;
    --accent: #FFD6E0;
    --background: #FFF5F7;
}
```

### Timeline
Edit timeline data in `index.html` (lines 70-150)

### Gallery
Edit gallery data in `js/main.js` (lines 100-150)

### Quiz
Edit quiz questions in `js/quiz.js` (lines 5-30)

### Love Reasons
Edit reasons array in `js/main.js` (lines 350-380)

### Love Letter
Edit letter text in `js/main.js` (lines 280-300)

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Technologies Used

- HTML5
- CSS3 (Custom Properties, Animations)
- Vanilla JavaScript
- GSAP (animations)
- Typed.js (text effects)
- Canvas Confetti (celebrations)
- AOS (scroll animations)

## Tips

1. **Music**: Start muted by default (click music button to unmute)
2. **Images**: Use high-quality images for best results
3. **Mobile**: Test on mobile devices for responsiveness
4. **Personalization**: Replace all placeholder content with your personal memories

## Easter Egg

Press the keys **L-O-V-E** in sequence to reveal a secret message! 💝

## License

Created with love for Valentine's Day 2026 ❤️

---

**Happy Valentine's Day! 💕**
