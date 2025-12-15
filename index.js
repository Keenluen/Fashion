document.addEventListener('DOMContentLoaded', function() {
  
  const dropdownContainers = document.querySelectorAll('.has-dropdown');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav_links');
  
  // --- DESKTOP HOVER LOGIC ---
  dropdownContainers.forEach(function(container) {
    
    // Check if we are on a desktop size (e.g., > 900px)
    const isDesktop = window.matchMedia('(min-width: 901px)').matches;
    
    if (isDesktop) {
        // Desktop Hover: show on mouse enter
        container.addEventListener('mouseenter', function() {
          container.classList.add('is-open');
        });

        // Desktop Hover: hide on mouse leave with a slight delay
        container.addEventListener('mouseleave', function() {
          setTimeout(() => {
            if (!container.matches(':hover')) {
              container.classList.remove('is-open');
            }
          }, 150); 
        });
    } else {
        // Mobile Click: Toggle dropdown on click
        const dropdownToggle = container.querySelector('.dropdown-toggle');
        dropdownToggle.addEventListener('click', function(e) {
            e.preventDefault();
            // Toggle the 'is-open' class only on the clicked dropdown
            container.classList.toggle('is-open');
            
            // Close other open dropdowns (optional, but good practice)
            dropdownContainers.forEach(otherContainer => {
                if (otherContainer !== container) {
                    otherContainer.classList.remove('is-open');
                }
            });
        });
    }
  });
  
  // --- MOBILE MENU TOGGLE LOGIC ---
  menuToggle.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    
    // Change icon from hamburger to X
    const icon = menuToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
      
      // Close all dropdowns when closing main menu
      dropdownContainers.forEach(container => container.classList.remove('is-open'));
    }
  });
});

// --- HEADER SCROLL LOGIC ---
const header = document.querySelector('header');
const scrollThreshold = 150; // The number of pixels to scroll before the color changes

function handleScroll() {
  // Check if the vertical scroll position is past the threshold
  if (window.scrollY > scrollThreshold) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

// Attach the function to the scroll event
window.addEventListener('scroll', handleScroll);

// Also run it once on page load in case the user reloads while already scrolled down
handleScroll();

document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    const leftArrow = document.querySelector('.left-arrow');
    const rightArrow = document.querySelector('.right-arrow');

    // Get the width of a single item to know how far to scroll
    const itemWidth = document.querySelector('.portfolio-item').offsetWidth;
    const gap = 20; // Must match the CSS gap value

    leftArrow.addEventListener('click', () => {
        // Scroll left by the width of one item plus the gap
        track.scrollBy({
            left: -(itemWidth + gap),
            behavior: 'smooth'
        });
    });

    rightArrow.addEventListener('click', () => {
        // Scroll right by the width of one item plus the gap
        track.scrollBy({
            left: (itemWidth + gap),
            behavior: 'smooth'
        });
    });
});