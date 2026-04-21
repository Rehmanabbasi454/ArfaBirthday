// ===== MUSIC CONTROL =====
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
let isPlaying = false;

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.textContent = '🎵';
        musicToggle.classList.remove('playing');
    } else {
        bgMusic.play().catch(e => console.log('Audio play failed:', e));
        musicToggle.textContent = '🎶';
        musicToggle.classList.add('playing');
    }
    isPlaying = !isPlaying;
});

// ===== SECTION NAVIGATION =====
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none';
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    targetSection.style.display = 'flex';
    setTimeout(() => {
        targetSection.classList.add('active');
    }, 50);
    
    // Trigger confetti on special sections
    if (sectionId === 'birthday-message' || sectionId === 'cake') {
        launchConfetti();
    }
    
    // Start typewriter for specific section
    if (sectionId === 'day-we-met') {
        setTimeout(typeWriter, 500);
    }
    
    // Create floating hearts for birthday message
    if (sectionId === 'birthday-message') {
        createFloatingHearts();
    }
}

// ===== LIBRARY DOOR ANIMATION =====
function enterLibrary() {
   const door = document.querySelector('.library-door');
    door.classList.add('open');
    
    setTimeout(() => {
        showSection('day-we-met');
    }, 2000);
}
    // Play music on first interaction
    if (!isPlaying) {
        bgMusic.play().catch(e => console.log('Audio play failed:', e));
        musicToggle.textContent = '🎶';
        musicToggle.classList.add('playing');
        isPlaying = true;
    }
    
    setTimeout(() => {
        showSection('day-we-met');
    }, 2000);


// ===== TYPEWRITER EFFECT =====
const typewriterText = "Library mein pehli nazar... shayad kitaabon ne hi hamara introduction karwaya. Us din se lekar aaj tak, tum meri zindagi ki sabse khoobsurat kitaab ban gayi ho. Har page tumhare saath likha ja raha hai, aur har chapter se pehle se behtar lagta hai.";
let typeIndex = 0;

function typeWriter() {
    const element = document.getElementById('typewriter');
    if (!element) return;
    
    element.innerHTML = '';
    typeIndex = 0;
    
    function type() {
        if (typeIndex < typewriterText.length) {
            element.innerHTML += typewriterText.charAt(typeIndex);
            typeIndex++;
            setTimeout(type, 50);
        }
    }
    
    type();
}

// ===== FLIP CARD FUNCTION =====
function flipCard(element) {
    element.classList.toggle('flipped');
    
    // Add subtle sound effect (optional - browser policy may block)
    // const flipSound = new Audio('audio/flip.mp3');
    // flipSound.play().catch(e => {});
}

// ===== BLOW CANDLE =====
function blowCandle() {
    const flame = document.getElementById('flame');
    const wishMessage = document.getElementById('wish-message');
    const cakeText = document.querySelector('.cake-text');
    
    flame.classList.add('out');
    cakeText.style.display = 'none';
    
    setTimeout(() => {
        wishMessage.classList.remove('hidden');
        setTimeout(() => {
            wishMessage.classList.add('visible');
        }, 100);
        launchConfetti();
    }, 600);
}

// ===== CONFETTI SYSTEM =====
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettiParticles = [];
const colors = ['#9CAF88', '#D4A5A5', '#D4AF37', '#FDF6E3', '#FF6B6B', '#4ECDC4'];

function launchConfetti() {
    confettiParticles = [];
    for (let i = 0; i < 150; i++) {
        confettiParticles.push({
            x: Math.random() * canvas.width,
            y: -10,
            w: Math.random() * 10 + 5,
            h: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 4 - 2,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5
        });
    }
    animateConfetti();
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    confettiParticles.forEach((p, index) => {
        ctx.save();
        ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
        
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;
        
        // Remove particles that fall off screen
        if (p.y > canvas.height) {
            confettiParticles.splice(index, 1);
        }
    });
    
    if (confettiParticles.length > 0) {
        requestAnimationFrame(animateConfetti);
    }
}

// ===== FLOATING HEARTS =====
function createFloatingHearts() {
    const container = document.getElementById('hearts-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 4 + 's';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        container.appendChild(heart);
    }
}

// ===== WINDOW RESIZE =====
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    // Show welcome section
    document.getElementById('welcome').style.display = 'flex';
    
    // Preload images (optional enhancement)
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        const src = img.getAttribute('src');
        if (src && !src.includes('photo')) {
            const preloadImg = new Image();
            preloadImg.src = src;
        }
    });
});