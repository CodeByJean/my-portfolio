// Navbar functionality
document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const navbar = document.querySelector('.navbar');
    const navbarContent = document.querySelector('.navbar-content');
    const navbarToggle = document.getElementById('navbar-toggle');
    const navbarMenu = document.getElementById('navbar-menu');
    const navbarLinks = document.querySelectorAll('.navbar-link');
    const placeholder = document.querySelector('.navbar-placeholder');
    const sentinel = document.querySelector('.navbar-sentinel');
    
    // Check if all required elements exist
    if (!navbar || !navbarContent || !navbarToggle || !navbarMenu || !navbarLinks.length || !placeholder || !sentinel) {
        console.error('Required elements not found');
        return;
    }

    // Toggle mobile menu with animations
    function toggleMenu() {
        const isActive = !navbarMenu.classList.contains('active');
        
        // Toggle active class with animation
        navbarMenu.classList.toggle('active', isActive);
        navbarToggle.classList.toggle('active', isActive);
        navbarToggle.setAttribute('aria-expanded', isActive);
        
        // Add/remove event listeners for menu open/close
        if (isActive) {
            document.addEventListener('click', handleClickOutside);
            document.addEventListener('keydown', handleEscape);
        } else {
            document.removeEventListener('click', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        }
    }

    // Close menu when clicking outside
    function handleClickOutside(e) {
        if (navbarMenu.classList.contains('active') && 
            !navbarMenu.contains(e.target) && 
            !navbarToggle.contains(e.target) &&
            e.target !== navbarMenu) {
            toggleMenu();
        }
    }
    
    // Close menu on escape key
    function handleEscape(e) {
        if (e.key === 'Escape' && navbarMenu.classList.contains('active')) {
            toggleMenu();
        }
    }

    // Smooth scroll to section
    function handleNavLinkClick(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offset = navbar.offsetHeight;
            const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - offset;
            
            // Smooth scroll
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Close menu on mobile after clicking a link
            if (window.innerWidth <= 768) {
                toggleMenu();
            }
        }
    }

    // Sticky navbar on scroll with IntersectionObserver
    function initStickyNavbar() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    navbar.classList.toggle('is-sticky', !entry.isIntersecting);
                    
                    // Update placeholder height when sticky
                    if (!entry.isIntersecting) {
                        placeholder.style.display = 'block';
                        placeholder.style.height = `${navbar.offsetHeight}px`;
                    } else {
                        placeholder.style.display = 'none';
                        placeholder.style.height = '0';
                    }
                });
            },
            {
                root: null,
                rootMargin: '0px',
                threshold: 0
            }
        );
        
        observer.observe(sentinel);
    }
    
    // Update active link based on scroll position
    function updateActiveLink() {
        const scrollPosition = window.scrollY + 100; // Offset for better UX
        
        // Get all sections that have an ID
        const sections = Array.from(document.querySelectorAll('section[id]'));
        
        // Find the section that's currently in view
        let currentSection = null;
        let minDistance = Infinity;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            // Calculate distance from the top of the viewport to the section
            const distance = Math.abs(scrollPosition - sectionTop);
            
            // Check if this section is closer than the current closest
            if (distance < minDistance) {
                minDistance = distance;
                currentSection = sectionId;
            }
        });
        
        // Update active state on links
        if (currentSection) {
            navbarLinks.forEach(link => {
                const linkHref = link.getAttribute('href').substring(1);
                const isActive = linkHref === currentSection;
                
                link.classList.toggle('active', isActive);
                link.setAttribute('aria-current', isActive ? 'page' : null);
            });
        }
    }
    
    // Handle window resize
    function handleResize() {
        // Close menu when resizing to desktop
        if (window.innerWidth > 768 && navbarMenu.classList.contains('active')) {
            toggleMenu();
        }
        
        // Update sticky state
        updateActiveLink();
        
        // Update placeholder height if sticky
        if (navbar.classList.contains('is-sticky')) {
            placeholder.style.height = `${navbar.offsetHeight}px`;
        }
    }

    // Event Listeners
    navbarToggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleMenu();
    });
    
    navbarLinks.forEach(link => {
        link.addEventListener('click', handleNavLinkClick);
    });
    
    // Use passive event listeners for better performance
    window.addEventListener('scroll', updateActiveLink, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    
    // Add index to menu items for animation
    navbarLinks.forEach((link, index) => {
        link.style.setProperty('--i', index);
    });
    
    // Initialize
    initStickyNavbar();
    updateActiveLink();
    
    // Initial placeholder setup
    if (navbar.classList.contains('is-sticky')) {
        placeholder.style.display = 'block';
        placeholder.style.height = `${navbar.offsetHeight}px`;
    }
});
