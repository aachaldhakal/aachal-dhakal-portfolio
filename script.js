// Portfolio Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation
    const sections = document.querySelectorAll('.desktop-frame');
    
    // Add scroll indicators
    function addScrollIndicators() {
        const indicators = document.createElement('div');
        indicators.className = 'scroll-indicators';
        indicators.innerHTML = `
            <div class="indicator active" data-section="0"></div>
            <div class="indicator" data-section="1"></div>
            <div class="indicator" data-section="2"></div>
            <div class="indicator" data-section="3"></div>
        `;
        document.body.appendChild(indicators);
        
        // Add CSS for indicators
        const style = document.createElement('style');
        style.textContent = `
            .scroll-indicators {
                position: fixed;
                right: 20px;
                top: 50%;
                transform: translateY(-50%);
                z-index: 1000;
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            .indicator {
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                cursor: pointer;
                transition: all 0.3s ease;
                border: 2px solid #8182C5;
            }
            .indicator.active {
                background: #8182C5;
                transform: scale(1.2);
            }
            .indicator:hover {
                background: #6366f1;
                transform: scale(1.1);
            }
        `;
        document.head.appendChild(style);
    }
    
    // Initialize scroll indicators
    addScrollIndicators();
    
    // Handle indicator clicks
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('indicator')) {
            const sectionIndex = parseInt(e.target.dataset.section);
            sections[sectionIndex].scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
    
    // Update active indicator on scroll
    function updateActiveIndicator() {
        const indicators = document.querySelectorAll('.indicator');
        const scrollPosition = window.scrollY + window.innerHeight / 2;
        
        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                indicators.forEach(ind => ind.classList.remove('active'));
                indicators[index].classList.add('active');
            }
        });
    }
    
    // Throttled scroll event
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(updateActiveIndicator, 100);
    });
    
    // Parallax effect for hero images
    function parallaxEffect() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.image-1, .image-2, .image-3, .image-4, .image-5, .image-6, .image-7');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }
    
    // Throttled parallax
    let parallaxTimeout;
    window.addEventListener('scroll', function() {
        if (parallaxTimeout) {
            clearTimeout(parallaxTimeout);
        }
        parallaxTimeout = setTimeout(parallaxEffect, 16);
    });
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('.arrow-right, .arrow-left, .medal-icon, .resume-icon, .about-icon, .home-icon');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
            this.style.transition = 'all 0.3s ease';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Add click handlers for navigation arrows
    document.querySelectorAll('.arrow-right, .arrow-left').forEach(arrow => {
        arrow.addEventListener('click', function() {
            const currentSection = this.closest('.desktop-frame');
            const nextSection = currentSection.nextElementSibling;
            const prevSection = currentSection.previousElementSibling;
            
            if (this.classList.contains('arrow-right') && nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            } else if (this.classList.contains('arrow-left') && prevSection) {
                prevSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Add typing effect to name title
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // Initialize typing effect when page loads
    const nameTitle = document.querySelector('.name-title');
    if (nameTitle) {
        const originalText = nameTitle.textContent;
        setTimeout(() => {
            typeWriter(nameTitle, originalText, 150);
        }, 1000);
    }
    
    // Add fade-in animation for sections
    function fadeInOnScroll() {
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const scrollPosition = window.scrollY + window.innerHeight;
            
            if (scrollPosition > sectionTop + sectionHeight * 0.3) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Initialize fade-in styles
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        if (index === 0) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
    
    // Initialize fade-in on scroll
    window.addEventListener('scroll', fadeInOnScroll);
    fadeInOnScroll(); // Run once on load
    
    // Add smooth transitions between sections
    function smoothSectionTransitions() {
        let isScrolling = false;
        
        window.addEventListener('scroll', function() {
            if (!isScrolling) {
                window.requestAnimationFrame(function() {
                    isScrolling = false;
                });
                isScrolling = true;
            }
        });
    }
    
    smoothSectionTransitions();
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            const currentSection = document.querySelector('.desktop-frame:target') || sections[0];
            const nextSection = currentSection.nextElementSibling;
            if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const currentSection = document.querySelector('.desktop-frame:target') || sections[0];
            const prevSection = currentSection.previousElementSibling;
            if (prevSection) {
                prevSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
    
    // Add touch/swipe support for mobile
    let touchStartY = 0;
    let touchEndY = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartY = e.changedTouches[0].screenY;
    });
    
    document.addEventListener('touchend', function(e) {
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartY - touchEndY;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe up - next section
                const currentSection = document.elementFromPoint(window.innerWidth/2, window.innerHeight/2).closest('.desktop-frame');
                const nextSection = currentSection?.nextElementSibling;
                if (nextSection) {
                    nextSection.scrollIntoView({ behavior: 'smooth' });
                }
            } else {
                // Swipe down - previous section
                const currentSection = document.elementFromPoint(window.innerWidth/2, window.innerHeight/2).closest('.desktop-frame');
                const prevSection = currentSection?.previousElementSibling;
                if (prevSection) {
                    prevSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        }
    }
    
    console.log('Portfolio website loaded successfully!');
});
