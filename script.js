document.addEventListener('DOMContentLoaded', function() {
    // Initialize lazy loading
    if ('loading' in HTMLImageElement.prototype) {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        lazyImages.forEach(img => {
            img.loading = 'lazy';
        });
    } else {
        // Fallback for browsers that don't support native lazy loading
        const lazyLoad = function() {
            const lazyImages = document.querySelectorAll('img.lazy');
            
            lazyImages.forEach(img => {
                if (img.getBoundingClientRect().top <= window.innerHeight && img.getBoundingClientRect().bottom >= 0 && getComputedStyle(img).display !== "none") {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    img.classList.add('loaded');
                }
            });
        };
        
        document.addEventListener('scroll', lazyLoad);
        window.addEventListener('resize', lazyLoad);
        window.addEventListener('orientationchange', lazyLoad);
        lazyLoad();
    }
    
    // Load Blog Posts
    const blogGrid = document.getElementById('blog-grid');
    if (blogGrid) {
        fetch('blog.json')
            .then(response => response.json())
            .then(posts => {
                posts.forEach(post => {
                    const postElement = document.createElement('div');
                    postElement.className = 'bg-white rounded-xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl';
                    postElement.innerHTML = `
                        <img class="w-full h-48 object-cover" src="${post.image}" alt="${post.title}">
                        <div class="p-6">
                            <h3 class="text-xl font-semibold text-primary mb-2">${post.title}</h3>
                            <p class="text-neutral-600 mb-4">
                                ${post.excerpt}
                            </p>
                            <a href="${post.link}" target="_blank" class="text-accent font-medium hover:text-opacity-80 transition-colors duration-300 flex items-center">
                                Read More
                                <i data-feather="arrow-right" class="ml-2 w-4 h-4"></i>
                            </a>
                        </div>
                    `;
                    blogGrid.appendChild(postElement);
                });
                // Re-initialize feather icons for the new elements
                if (typeof feather !== 'undefined') {
                    feather.replace();
                }
            })
            .catch(error => {
                console.error('Error loading blog posts:', error);
                blogGrid.innerHTML = '<p class="text-center text-gray-500 col-span-3">Unable to load blog posts at this time.</p>';
            });
    }

    // Scroll animations
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.fade-in, [data-animate]');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            
            if (elementTop < window.innerHeight && elementBottom >= 0) {
                element.classList.add('animate');
            }
        });
    };
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();

    const closeButtons = document.querySelectorAll('.legal-close-btn');
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const target = button.getAttribute('data-close');
            if (!target) return;
            const modal = document.getElementById(target);
            if (modal) {
                modal.classList.add('hidden');
            }
        });
    });

    ['privacy-modal', 'terms-modal', 'cookie-modal'].forEach(id => {
        const modal = document.getElementById(id);
        if (!modal) return;
        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.classList.add('hidden');
            }
        });
    });

    // Testimonial Slider
    const slider = document.getElementById('testimonial-slider');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    
    if (slider && prevBtn && nextBtn) {
        let currentIndex = 0;
        const totalSlides = slider.children.length;
        
        const updateSlider = () => {
            slider.style.transform = `translateX(-${currentIndex * 100}%)`;
        };
        
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateSlider();
        });
        
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            updateSlider();
        });

        // Auto slide
        let interval = setInterval(() => {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateSlider();
        }, 8000);

        // Pause on hover
        slider.parentElement.addEventListener('mouseenter', () => clearInterval(interval));
        slider.parentElement.addEventListener('mouseleave', () => {
            interval = setInterval(() => {
                currentIndex = (currentIndex + 1) % totalSlides;
                updateSlider();
            }, 8000);
        });
    }
});
