
document.addEventListener('DOMContentLoaded', function() {
    initEnvelope();
    
    // Add photo placeholders for missing images
    handleMissingImages();
});

// ==================== 
// Envelope Interaction
// ====================

function initEnvelope() {
    const wrapper = document.querySelector('.wrapper');
    const hint = document.querySelector('.envelope-hint');
    
    wrapper.addEventListener('click', function() {
        // Add opened class for animation
        this.classList.add('opened');
        
        // Hide hint
        hint.style.opacity = '0';
        
        // After animation, go to letter section
        setTimeout(function() {
            goToSection('letter-section');
        }, 1200);
    });
}

// ==================== 
// Section Navigation
// ====================

function goToSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Scroll to top
        window.scrollTo(0, 0);
        
        if (sectionId === 'filmroll-section') {
            restartFilmAnimation();
        }
    }
}

// ==================== 
// Restart Function
// ====================

function restart() {
    const wrapper = document.querySelector('.wrapper');
    wrapper.classList.remove('opened');
    
    const hint = document.querySelector('.envelope-hint');
    hint.style.opacity = '1';
    
    // Go back to envelope section
    goToSection('envelope-section');
}

// ==================== 
// Film Roll Animation
// ====================

function restartFilmAnimation() {
    const filmStrip = document.querySelector('.film-strip');
    if (filmStrip) {
        // Reset animation
        filmStrip.style.animation = 'none';
        filmStrip.offsetHeight; // Trigger reflow
        filmStrip.style.animation = 'filmScroll 20s linear infinite';
    }
}

// ==================== 
// Handle Missing Images
// ====================

function handleMissingImages() {
    // Add placeholder styling for images that fail to load
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.parentElement.classList.add('placeholder');
            this.style.display = 'none';
        });
    });
}

// ==================== 
// Bonus: Add sparkle effect on hover
// ====================

document.addEventListener('mousemove', function(e) {
    // Only on closing section
    const closingSection = document.getElementById('closing-section');
    if (closingSection && closingSection.classList.contains('active')) {
        // Occasionally create sparkle
        if (Math.random() > 0.95) {
            createSparkle(e.clientX, e.clientY);
        }
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('span');
    sparkle.innerHTML = '✨';
    sparkle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
        font-size: 1.5rem;
        animation: sparkle 1s ease forwards;
        z-index: 1000;
    `;
    
    document.body.appendChild(sparkle);
    
    // Remove after animation
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Add sparkle animation to page
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkle {
        0% {
            opacity: 1;
            transform: scale(0) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0.5) rotate(360deg) translateY(-20px);
        }
    }
`;
document.head.appendChild(sparkleStyle);

// ==================== 
// Keyboard Navigation (Accessibility)
// ====================

document.addEventListener('keydown', function(e) {
    // Enter key to open envelope
    if (e.key === 'Enter') {
        const envelopeSection = document.getElementById('envelope-section');
        if (envelopeSection && envelopeSection.classList.contains('active')) {
            const wrapper = document.querySelector('.wrapper');
            if (!wrapper.classList.contains('opened')) {
                wrapper.click();
            }
        }
    }
    
    // Escape key to restart
    if (e.key === 'Escape') {
        restart();
    }
});
