class CustomHeader extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    position: sticky;
                    top: 0;
                    z-index: 50;
                    background-color: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(10px);
                    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
                }
                
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 1.5rem;
                }
                
                .nav-container {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    height: 80px;
                }
                
                .logo {
                    display: flex;
                    align-items: center;
                    font-weight: 700;
                    font-size: 1.25rem;
                    color: #034868;
                    text-decoration: none;
                }
                
                .logo img {
                    height: 50px;
                    width: auto;
                    margin-right: 0.75rem;
                }
                
                .nav-links {
                    display: flex;
                    align-items: center;
                    gap: 2rem;
                }
                
                .nav-link {
                    color: #034868;
                    font-weight: 500;
                    text-decoration: none;
                    transition: color 0.3s ease;
                    position: relative;
                }
                
                .nav-link:hover {
                    color: #e49273;
                }
                
                .nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: -4px;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background-color: #e49273;
                    transition: width 0.3s ease;
                }
                
                .nav-link:hover::after {
                    width: 100%;
                }
                
                .cta-button {
                    background-color: #e49273;
                    color: white;
                    font-weight: 500;
                    padding: 0.5rem 1.5rem;
                    border-radius: 9999px;
                    transition: all 0.3s ease;
                }
                
                .cta-button:hover {
                    background-color: #d17e5f;
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(227, 146, 115, 0.3);
                }
                
                .mobile-menu-button {
                    display: none;
                    background: none;
                    border: none;
                    color: #034868;
                    cursor: pointer;
                }
                
                .mobile-menu {
                    display: none;
                    position: absolute;
                    top: 80px;
                    left: 0;
                    right: 0;
                    background-color: white;
                    padding: 1.5rem;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }
                
                .mobile-menu.open {
                    display: block;
                }
                
                .mobile-nav-links {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }
                
                @media (max-width: 768px) {
                    .nav-links {
                        display: none;
                    }
                    
                    .mobile-menu-button {
                        display: block;
                    }
                }
            </style>
            
            <div class="container">
                <nav class="nav-container">
                    <a href="/" class="logo">
                        <img src="Logo.JPG" alt="Next Evolution Consulting">
                    </a>
                    
                    <div class="nav-links">
                        <a href="#about" class="nav-link">About</a>
                        <a href="#chops" class="nav-link">CHOPS® Method</a>
                        <a href="#services" class="nav-link">Services</a>
                        <a href="#testimonials" class="nav-link">Testimonials</a>
                        <a href="#blog" class="nav-link">Blog</a>
                        <a href="#contact" class="nav-link">Contact</a>
                        <a href="#booking" class="cta-button">Book a Call</a>
                    </div>
                    
                    <button class="mobile-menu-button" id="mobileMenuButton">
                        <i data-feather="menu"></i>
                    </button>
                </nav>
                
                <div class="mobile-menu" id="mobileMenu">
                    <div class="mobile-nav-links">
                        <a href="#about" class="nav-link">About</a>
                        <a href="#chops" class="nav-link">CHOPS® Method</a>
                        <a href="#services" class="nav-link">Services</a>
                        <a href="#testimonials" class="nav-link">Testimonials</a>
                        <a href="#blog" class="nav-link">Blog</a>
                        <a href="#contact" class="nav-link">Contact</a>
                        <a href="#booking" class="cta-button">Book a Call</a>
                    </div>
                </div>
            </div>
        `;
        
        // Initialize mobile menu
        const mobileMenuButton = this.shadowRoot.getElementById('mobileMenuButton');
        const mobileMenu = this.shadowRoot.getElementById('mobileMenu');
        
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
        });
        
        // Close mobile menu when clicking a link
        const mobileLinks = this.shadowRoot.querySelectorAll('.mobile-nav-links .nav-link, .mobile-nav-links .cta-button');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
            });
        });
        
        // Initialize feather icons manually for Shadow DOM
        const replaceIcons = () => {
            this.shadowRoot.querySelectorAll('[data-feather]').forEach(el => {
                const iconName = el.getAttribute('data-feather');
                if (feather.icons[iconName]) {
                    el.outerHTML = feather.icons[iconName].toSvg({
                        class: 'feather feather-' + iconName
                    });
                }
            });
        };
        
        replaceIcons();
    }
}

customElements.define('custom-header', CustomHeader);