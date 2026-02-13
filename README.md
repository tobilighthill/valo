# 💖 Valentine's Day Love Story Web App

A stunning, interactive web application created with love to ask that special someone to be your Valentine! This app features beautiful animations, personal photos and videos, and engaging interactive elements.

## ✨ Features

### 🎬 **Personal Media Integration**
- **Your Photos**: All your personal images are beautifully displayed throughout the app
- **Your Videos**: Three special video moments showcased in an elegant video gallery
- **3D Photo Carousel**: Auto-rotating carousel with smooth 3D transitions
- **Floating Photo Memories**: Animated floating photos that drift gracefully across the screen

### 🎮 **Interactive Elements**

#### 1. **The Question**
- Beautiful intro screen with the main Valentine's question
- Playful "No" button that runs away when hovered
- "Yes" button that grows larger each time "No" is avoided

#### 2. **Video Gallery with Modal Player**
- Click any video to open it in a beautiful fullscreen modal
- All three of your special videos included
- Smooth transitions and professional video player controls

#### 3. **Interactive Photo Lightbox**
- Click any photo to view it in fullscreen
- Navigate between photos with arrow keys or on-screen buttons
- Press ESC to close

#### 4. **Love Quiz**
- Fun interactive quiz about your relationship
- Beautiful animations and feedback
- Sweet message at the end regardless of score

#### 5. **Love Message Generator**
- Click to generate random romantic messages
- 10 unique heartfelt messages
- Smooth fade-in animations

### 🎨 **Visual Effects**

- **Animated Heart Particles**: Floating hearts in the background
- **Glassmorphism Design**: Modern frosted glass effects throughout
- **Smooth Scroll Animations**: Elements reveal as you scroll
- **Interactive Envelope**: Click to open and read a love letter
- **Parallax Effects**: Depth and motion as you navigate
- **Gradient Backgrounds**: Rich Valentine's Day color palette

### 🎵 **Audio**
- Background music control
- Romantic music plays automatically when "Yes" is clicked
- Toggle music on/off with floating button

### 📱 **Fully Responsive**
- Works beautifully on desktop, tablet, and mobile
- Optimized layouts for all screen sizes
- Touch-friendly interactions

## 🚀 How to Use

1. **Open the App**: Simply open `index.html` in any modern web browser
2. **Answer the Question**: Click "YES, FOREVER" to begin the journey
3. **Explore**: Scroll through all the beautiful sections
4. **Interact**: 
   - Click photos to view them fullscreen
   - Click videos to watch them
   - Take the love quiz
   - Generate love messages
   - Open the envelope to read the letter

## 📁 File Structure

```
Val/
├── index.html          # Main HTML structure
├── style.css           # All styling and animations
├── script.js           # Interactive functionality
├── README.md           # This file
└── val/                # Your personal media folder
    ├── WhatsApp Image 2026-02-12 at 21.42.38 (1).jpeg
    ├── WhatsApp Image 2026-02-12 at 21.42.38.jpeg
    ├── WhatsApp Video 2026-02-12 at 22.46.40.mp4
    ├── WhatsApp Video 2026-02-12 at 22.51.58.mp4
    └── WhatsApp Video 2026-02-12 at 22.52.21.mp4
```

## 🎯 Sections Overview

1. **Intro Screen** - The main question with playful interactions
2. **Celebration Hero** - Initial celebration when "Yes" is clicked
3. **Our Moments Timeline** - Beautiful timeline of your relationship
4. **Love Letter** - Interactive envelope with a heartfelt message
5. **Our Future** - Dreams and plans together
6. **3D Photo Carousel** - Your photos in a stunning 3D carousel
7. **Video Montage** - All your special video moments
8. **Photo Gallery** - Polaroid-style photo display with lightbox
9. **Love Quiz** - Interactive quiz about your relationship
10. **Floating Memories** - Animated floating photos
11. **Love Message Generator** - Random romantic messages
12. **Reasons to Love You** - List of reasons why they're special
13. **Countdown & Finale** - Countdown to Valentine's Day with final message

## 🎨 Customization

### Update Personal Message
Edit line 98 in `index.html`:
```html
<p class="signature">Forever yours, [Your Name]</p>
```

### Change Countdown Date
Edit line 336 in `script.js`:
```javascript
const targetDate = new Date('February 14, 2026 00:00:00').getTime();
```

### Add More Love Messages
Edit the `loveMessages` array in `script.js` (starting at line 305)

### Customize Quiz Questions
Edit the quiz questions in `index.html` (lines 197-231)

## 💝 Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Advanced animations, gradients, glassmorphism
- **Vanilla JavaScript** - Interactive functionality
- **Google Fonts** - Dancing Script, Playfair Display, Great Vibes

## 🌟 Special Features

- **No Framework Dependencies**: Pure HTML, CSS, and JavaScript
- **Lightweight**: Fast loading and smooth performance
- **Keyboard Navigation**: Arrow keys for lightbox, ESC to close modals
- **Auto-rotating Carousel**: Changes every 5 seconds
- **Confetti Effect**: Celebration hearts when "Yes" is clicked
- **Smooth Transitions**: Professional animations throughout

## 📝 Notes

- All media files are loaded from the `val/` subdirectory
- The app works offline once loaded
- Best viewed in modern browsers (Chrome, Firefox, Safari, Edge)
- Music requires user interaction to play (browser security)

## 💌 Made with Love

This app was crafted with attention to every detail to create an unforgettable experience. Every animation, every transition, and every word was chosen to express love in the most beautiful way possible.

---

**Happy Valentine's Day! 💖**
