/**
 * PKL Report Presentation - JavaScript Controller
 * 
 * This script handles:
 * - Slide navigation (next/previous)
 * - Keyboard navigation (arrow keys)
 * - Progress bar updates
 * - Slide indicator updates
 * - Fullscreen mode
 * 
 * How to use:
 * 1. Open index.html in a web browser
 * 2. Use the navigation buttons at the bottom or arrow keys to navigate
 * 3. Press F11 or click the fullscreen button for presentation mode
 */

// ============================================
// GLOBAL VARIABLES
// ============================================

// Get all slide elements from the DOM
const slides = document.querySelectorAll('.slide');

// Total number of slides
const totalSlides = slides.length;

// Current slide index (starts at 0)
let currentSlide = 0;

// Get navigation elements
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slideIndicator = document.getElementById('slideIndicator');
const progressBar = document.getElementById('progressBar');
const fullscreenBtn = document.getElementById('fullscreenBtn');

// ============================================
// SLIDE NAVIGATION FUNCTIONS
// ============================================

/**
 * Updates the display to show the current slide
 * - Adds 'active' class to current slide
 * - Adds 'prev' class to slides that have been passed
 * - Removes classes from upcoming slides
 */
function updateSlideDisplay() {
    slides.forEach((slide, index) => {
        // Remove all state classes first
        slide.classList.remove('active', 'prev');
        
        if (index === currentSlide) {
            // Current slide - show it
            slide.classList.add('active');
        } else if (index < currentSlide) {
            // Previous slides - move them to the left
            slide.classList.add('prev');
        }
        // Future slides will have no class (default: hidden on right)
    });
    
    // Update the slide indicator text
    updateIndicator();
    
    // Update the progress bar
    updateProgressBar();
    
    // Update button states
    updateButtonStates();
}

/**
 * Updates the slide indicator to show current position
 * Example: "Slide 3 / 12"
 */
function updateIndicator() {
    // Add 1 to currentSlide because array is 0-indexed but we show 1-indexed
    slideIndicator.textContent = `Slide ${currentSlide + 1} / ${totalSlides}`;
}

/**
 * Updates the progress bar width based on current slide
 * Progress = (currentSlide + 1) / totalSlides * 100
 */
function updateProgressBar() {
    const progress = ((currentSlide + 1) / totalSlides) * 100;
    progressBar.style.width = `${progress}%`;
}

/**
 * Updates navigation button states
 * - Disables 'Previous' on first slide
 * - Disables 'Next' on last slide
 */
function updateButtonStates() {
    // Disable previous button on first slide
    if (currentSlide === 0) {
        prevBtn.classList.add('opacity-50', 'cursor-not-allowed');
        prevBtn.disabled = true;
    } else {
        prevBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        prevBtn.disabled = false;
    }
    
    // Disable next button on last slide
    if (currentSlide === totalSlides - 1) {
        nextBtn.classList.add('opacity-50', 'cursor-not-allowed');
        nextBtn.disabled = true;
    } else {
        nextBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        nextBtn.disabled = false;
    }
}

/**
 * Navigates to the next slide
 * Only works if not already on the last slide
 */
function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updateSlideDisplay();
    }
}

/**
 * Navigates to the previous slide
 * Only works if not already on the first slide
 */
function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlideDisplay();
    }
}

/**
 * Navigates to a specific slide by index
 * @param {number} index - The slide index to navigate to (0-based)
 */
function goToSlide(index) {
    if (index >= 0 && index < totalSlides) {
        currentSlide = index;
        updateSlideDisplay();
    }
}

// ============================================
// FULLSCREEN FUNCTIONALITY
// ============================================

/**
 * Toggles fullscreen mode for better presentation experience
 */
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        // Enter fullscreen
        document.documentElement.requestFullscreen().catch(err => {
            console.log('Error entering fullscreen:', err);
        });
    } else {
        // Exit fullscreen
        document.exitFullscreen();
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

// Button click events
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);
fullscreenBtn.addEventListener('click', toggleFullscreen);

// Keyboard navigation
document.addEventListener('keydown', (event) => {
    switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ': // Spacebar
            event.preventDefault(); // Prevent page scrolling
            nextSlide();
            break;
        case 'ArrowLeft':
        case 'ArrowUp':
            event.preventDefault();
            prevSlide();
            break;
        case 'Home':
            event.preventDefault();
            goToSlide(0); // Go to first slide
            break;
        case 'End':
            event.preventDefault();
            goToSlide(totalSlides - 1); // Go to last slide
            break;
        case 'f':
        case 'F':
            toggleFullscreen();
            break;
    }
});

// Touch swipe support for mobile devices
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener('touchend', (event) => {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

/**
 * Handles touch swipe gestures for mobile navigation
 * Swipe left = next slide
 * Swipe right = previous slide
 */
function handleSwipe() {
    const swipeThreshold = 50; // Minimum swipe distance in pixels
    const difference = touchStartX - touchEndX;
    
    if (Math.abs(difference) > swipeThreshold) {
        if (difference > 0) {
            // Swiped left - go to next slide
            nextSlide();
        } else {
            // Swiped right - go to previous slide
            prevSlide();
        }
    }
}

// ============================================
// INITIALIZATION
// ============================================

// Initialize the presentation when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Set initial state
    updateSlideDisplay();
    
    // Log helpful instructions to console
    console.log('=== PKL Presentation Loaded ===');
    console.log('Navigation:');
    console.log('  - Arrow Keys: Navigate slides');
    console.log('  - Spacebar: Next slide');
    console.log('  - Home: First slide');
    console.log('  - End: Last slide');
    console.log('  - F: Toggle fullscreen');
    console.log('  - Swipe: Mobile navigation');
});

/**
 * ============================================
 * HOW TO PRESENT THIS PRESENTATION
 * ============================================
 * 
 * 1. OPENING THE PRESENTATION:
 *    - Double-click on index.html to open in your default browser
 *    - Or right-click > Open with > Choose your preferred browser
 * 
 * 2. ENTERING FULLSCREEN MODE:
 *    - Press F11 on your keyboard, OR
 *    - Click the fullscreen button (🖥️) in the top-right corner, OR
 *    - Press the 'F' key
 * 
 * 3. NAVIGATING SLIDES:
 *    - Click the navigation buttons at the bottom
 *    - Use Left/Right arrow keys
 *    - Use Up/Down arrow keys
 *    - Press Spacebar to go forward
 *    - On mobile: Swipe left/right
 * 
 * 4. QUICK NAVIGATION:
 *    - Press Home to go to the first slide
 *    - Press End to go to the last slide
 * 
 * 5. TIPS FOR BEST PRESENTATION:
 *    - Use fullscreen mode for the best experience
 *    - Practice navigating before the actual presentation
 *    - The progress bar at the bottom shows your progress
 *    - Works offline - no internet needed once opened
 */
