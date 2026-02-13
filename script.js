// Elements
const introScreen = document.getElementById('intro-screen');
const loveJourney = document.getElementById('love-journey');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const musicToggle = document.getElementById('music-toggle');
const bgMusic = document.getElementById('bg-music');

// State
let isPlaying = false;
let yesScale = 1;

// 1. INTRO TO JOURNEY TRANSITION
yesBtn.addEventListener('click', () => {
    // Reveal transition
    introScreen.style.transition = 'all 1.5s ease-out';
    introScreen.style.opacity = '0';
    introScreen.style.transform = 'scale(1.5)';

    setTimeout(() => {
        introScreen.classList.add('hidden');
        loveJourney.classList.remove('hidden');
        window.scrollTo(0, 0);
        startConfetti();
        if (!isPlaying) {
            bgMusic.play().catch(e => console.log("Auto-play blocked, wait for user interaction"));
            musicToggle.innerHTML = '🎵';
            isPlaying = true;
        }
    }, 1500);
});

// 2. THE RUNAWAY NO BUTTON
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    noBtn.style.zIndex = '9999';

    // Growth of Yes Button
    yesScale += 0.15;
    yesBtn.style.transform = `scale(${yesScale})`;

    // Playful alerts
    const messages = ["You can't do that! 😂", "Try again! 😜", "Wrong button! ❤️", "Nope! 🌹"];
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    noBtn.innerText = randomMsg;
});

// 3. MUSIC CONTROL
musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.innerHTML = '🔇';
    } else {
        bgMusic.play();
        musicToggle.innerHTML = '🎵';
    }
    isPlaying = !isPlaying;
});

// 4. ENVELOPE INTERACTION
const envelopeWrapper = document.querySelector('.envelope-wrapper');
if (envelopeWrapper) {
    envelopeWrapper.addEventListener('click', () => {
        envelopeWrapper.classList.toggle('open');
    });
}

// 5. SCROLL REVEAL LOGIC
function revealSections() {
    const reveals = document.querySelectorAll('.journey-section');
    reveals.forEach(section => {
        const windowHeight = window.innerHeight;
        const elementTop = section.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            section.classList.add('active');
            // Proactively reveal children
            const revealChildren = section.querySelectorAll('p, h2, .timeline-item, .polaroid, .reason-bar');
            revealChildren.forEach((child, index) => {
                setTimeout(() => {
                    child.style.opacity = '1';
                    child.style.transform = 'translateY(0)';
                }, index * 200);
            });
        }
    });
}
window.addEventListener('scroll', revealSections);

// 5. HEART PARTICLES SYSTEM
const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');
let hearts = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Heart {
    constructor(isConfetti = false) {
        this.reset(isConfetti);
    }

    reset(isConfetti) {
        this.x = Math.random() * canvas.width;
        this.y = isConfetti ? Math.random() * canvas.height : canvas.height + 100;
        this.size = Math.random() * 15 + 5;
        this.speed = Math.random() * 2 + 1;
        this.opacity = Math.random() * 0.6 + 0.2;
        this.color = ['#ff4d6d', '#ff758f', '#c9184a', '#ffb3c1'][Math.floor(Math.random() * 4)];
        this.sway = Math.random() * 2 - 1;
        this.swaySpeed = Math.random() * 0.05;
        this.angle = Math.random() * Math.PI * 2;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.beginPath();
        // Heart Path
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-this.size / 2, -this.size / 2, -this.size, this.size / 3, 0, this.size);
        ctx.bezierCurveTo(this.size, this.size / 3, this.size / 2, -this.size / 2, 0, 0);
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.y -= this.speed;
        this.x += Math.sin(this.y * this.swaySpeed) * 2;
        this.angle += 0.01;

        if (this.y < -100) {
            this.reset(false);
        }
    }
}

function initHearts() {
    for (let i = 0; i < 60; i++) {
        hearts.push(new Heart());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(h => {
        h.draw();
        h.update();
    });
    requestAnimationFrame(animate);
}

function startConfetti() {
    for (let i = 0; i < 100; i++) {
        hearts.push(new Heart(true));
    }
}

initHearts();
animate();

// 6. 3D CAROUSEL FUNCTIONALITY
let currentCarouselIndex = 0;
const carouselItems = document.querySelectorAll('.carousel-item');

function rotateCarousel(direction) {
    carouselItems[currentCarouselIndex].classList.remove('active');
    currentCarouselIndex = (currentCarouselIndex + direction + carouselItems.length) % carouselItems.length;
    carouselItems[currentCarouselIndex].classList.add('active');
}

// Auto-rotate carousel
setInterval(() => {
    if (carouselItems.length > 0) {
        rotateCarousel(1);
    }
}, 5000);

// 7. VIDEO MODAL FUNCTIONALITY
function openVideoModal(videoSrc) {
    const modal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    modal.style.display = 'flex';
    modalVideo.src = videoSrc;
    modalVideo.play();
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    modal.style.display = 'none';
    modalVideo.pause();
    modalVideo.src = '';
}

// Close video modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('videoModal');
    if (event.target === modal) {
        closeVideoModal();
    }
};

// 8. LIGHTBOX GALLERY FUNCTIONALITY
const lightboxImages = [
    'val/WhatsApp Image 2026-02-12 at 21.42.38 (1).jpeg',
    'val/WhatsApp Image 2026-02-12 at 21.42.38.jpeg'
];
let currentLightboxIndex = 0;

function openLightbox(index) {
    currentLightboxIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightbox.style.display = 'flex';
    lightboxImg.src = lightboxImages[currentLightboxIndex];
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
}

function changeLightboxImage(direction) {
    currentLightboxIndex = (currentLightboxIndex + direction + lightboxImages.length) % lightboxImages.length;
    document.getElementById('lightbox-img').src = lightboxImages[currentLightboxIndex];
}

// Close lightbox on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
        closeVideoModal();
    }
    if (e.key === 'ArrowLeft') changeLightboxImage(-1);
    if (e.key === 'ArrowRight') changeLightboxImage(1);
});

// 9. INTERACTIVE QUIZ FUNCTIONALITY
let quizScore = 0;
let currentQuestion = 0;

function answerQuiz(questionNum, answerNum) {
    const question = document.querySelector(`.quiz-question[data-question="${questionNum}"]`);
    const options = question.querySelectorAll('.quiz-option');
    const correctOption = question.querySelector('.quiz-option.correct');

    // Disable all options
    options.forEach(opt => opt.disabled = true);

    // Check if answer is correct
    if (options[answerNum].classList.contains('correct')) {
        options[answerNum].style.background = 'linear-gradient(45deg, #00ff88, #00cc66)';
        quizScore++;
    } else {
        options[answerNum].style.background = 'linear-gradient(45deg, #ff4d6d, #c9184a)';
        correctOption.style.background = 'linear-gradient(45deg, #00ff88, #00cc66)';
    }

    // Move to next question after delay
    setTimeout(() => {
        question.classList.remove('active');
        currentQuestion++;

        if (currentQuestion < 3) {
            document.querySelector(`.quiz-question[data-question="${currentQuestion}"]`).classList.add('active');
        } else {
            // Show results
            document.getElementById('quizScore').innerText = quizScore;
            document.querySelector('.quiz-result').classList.remove('hidden');
        }
    }, 1500);
}

function restartQuiz() {
    quizScore = 0;
    currentQuestion = 0;

    // Reset all questions
    document.querySelectorAll('.quiz-question').forEach((q, index) => {
        q.classList.remove('active');
        if (index === 0) q.classList.add('active');

        q.querySelectorAll('.quiz-option').forEach(opt => {
            opt.disabled = false;
            opt.style.background = '';
        });
    });

    document.querySelector('.quiz-result').classList.add('hidden');
}

// 10. LOVE MESSAGE GENERATOR
const loveMessages = [
    "Every moment with you feels like a beautiful dream I never want to wake up from. 💖",
    "You are the reason I believe in forever. I love you more each day! ✨",
    "My heart beats your name with every pulse. You are my everything! 💕",
    "In a world full of temporary things, you are my forever. 🌹",
    "You make my heart smile in ways I never knew were possible! 😊❤️",
    "Being with you is like living in a fairytale that never ends. 👑💖",
    "You are my today and all of my tomorrows. I love you infinitely! ♾️❤️",
    "Every love song makes sense when I think of you. 🎵💕",
    "You're not just my Valentine, you're my always and forever! 💍✨",
    "With you, I've found my happily ever after. 🏰❤️"
];

function generateLoveMessage() {
    const messageDiv = document.getElementById('generatedMessage');
    const randomMessage = loveMessages[Math.floor(Math.random() * loveMessages.length)];

    messageDiv.style.opacity = '0';
    messageDiv.style.transform = 'translateY(20px)';

    setTimeout(() => {
        messageDiv.innerHTML = `<p class="love-quote">${randomMessage}</p>`;
        messageDiv.style.opacity = '1';
        messageDiv.style.transform = 'translateY(0)';
    }, 300);
}

// 11. COUNTDOWN LOGIC
const targetDate = new Date('February 14, 2026 00:00:00').getTime();
setInterval(() => {
    const now = new Date().getTime();
    const diff = targetDate - now;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    const countdownEl = document.getElementById('countdown');
    if (countdownEl) {
        countdownEl.innerText = `${d}d ${h}h ${m}m ${s}s`;
    }
}, 1000);

