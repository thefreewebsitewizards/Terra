class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    background-color: #034868;
                    color: white;
                    padding: 4rem 0 2rem;
                }
                
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 1.5rem;
                }
                
                .footer-content {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 2rem;
                    margin-bottom: 3rem;
                }
                
                .footer-logo {
                    display: flex;
                    align-items: center;
                    font-size: 1.5rem;
                    font-weight: 700;
                    margin-bottom: 1.5rem;
                    color: white;
                    text-decoration: none;
                }
                
                .logo-icon {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-right: 0.75rem;
                    background-color: white;
                    border: 2px solid white;
                    overflow: hidden;
                }

                .logo-icon img {
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                    border-radius: 50%;
                }
                
                .footer-tagline {
                    color: #9fb0c4;
                    margin-bottom: 1.5rem;
                    line-height: 1.6;
                }
                
                .social-links {
                    display: flex;
                    gap: 1rem;
                }
                
                .social-link {
                    color: white;
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    background-color: rgba(255, 255, 255, 0.1);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s ease;
                }
                
                .social-link:hover {
                    background-color: #e49273;
                    transform: translateY(-3px);
                }
                
                .footer-heading {
                    font-size: 1.125rem;
                    font-weight: 600;
                    margin-bottom: 1.5rem;
                    color: white;
                }
                
                .footer-links {
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }
                
                .footer-link {
                    color: #9fb0c4;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                
                .footer-link:hover {
                    color: #e49273;
                }
                
                .footer-bottom {
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                    padding-top: 2rem;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                }
                
                .copyright {
                    color: #9fb0c4;
                    margin-bottom: 1rem;
                }
                
                .legal-links {
                    display: flex;
                    gap: 1.5rem;
                }
                
                .legal-link {
                    color: #9fb0c4;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                
                .legal-link:hover {
                    color: #e49273;
                }
                
                @media (max-width: 768px) {
                    .footer-content {
                        grid-template-columns: 1fr;
                    }
                    
                    .footer-bottom {
                        text-align: left;
                        align-items: flex-start;
                    }
                    
                    .legal-links {
                        flex-direction: column;
                        gap: 0.5rem;
                    }
                }
            </style>
            
            <div class="container">
                <div class="footer-content">
                    <div>
                        <a href="/" class="footer-logo">
                            <div class="logo-icon">
                                <img src="Logo.JPG" alt="NEC">
                            </div>
                            Next Evolution
                        </a>
                        <p class="footer-tagline">Changing for the better</p>
                        <div class="social-links">
                            <a href="https://www.facebook.com/NECinspires" class="social-link" target="_blank" aria-label="Facebook">
                                <i data-feather="facebook"></i>
                            </a>
                            <a href="https://www.instagram.com/necinspires/" class="social-link" target="_blank" aria-label="Instagram">
                                <i data-feather="instagram"></i>
                            </a>
                            <a href="https://www.tiktok.com/@necinspires" class="social-link" target="_blank" aria-label="TikTok">
                                <!-- Using video icon as substitute for TikTok since feather doesn't have tiktok -->
                                <i data-feather="video"></i>
                            </a>
                            <a href="https://www.snapchat.com/@necinspires" class="social-link" target="_blank" aria-label="Snapchat">
                                <!-- Using message-circle as substitute for Snapchat -->
                                <i data-feather="message-circle"></i>
                            </a>
                            <a href="https://www.linkedin.com/in/terra-nextevolution/" class="social-link" target="_blank" aria-label="LinkedIn">
                                <i data-feather="linkedin"></i>
                            </a>
                            <a href="https://utter4.wixsite.com/mysite-1234" class="social-link" target="_blank" aria-label="Website">
                                <i data-feather="globe"></i>
                            </a>
                        </div>
                    </div>
                    
                    <div>
                        <h3 class="footer-heading">Quick Links</h3>
                        <div class="footer-links">
                            <a href="#about" class="footer-link">About Terra</a>
                            <a href="#chops" class="footer-link">The CHOPS® Method</a>
                            <a href="#services" class="footer-link">Our Services</a>
                            <a href="#testimonials" class="footer-link">Client Success</a>
                            <a href="#blog" class="footer-link">Latest Insights</a>
                            <a href="https://chopsmethod.com" class="footer-link" target="_blank">CHOPS Method Assessment</a>
                        </div>
                    </div>
                    
                    <div>
                        <h3 class="footer-heading">Work With Us</h3>
                        <div class="footer-links">
                            <a href="#services" class="footer-link">1-on-1 Coaching</a>
                            <a href="#services" class="footer-link">Group Masterminds</a>
                            <a href="#services" class="footer-link">Organizational Consulting</a>
                            <a href="#contact" class="footer-link">Speaking & Workshops</a>
                            <a href="#contact" class="footer-link">Resources</a>
                        </div>
                    </div>
                    
                    <div>
                        <h3 class="footer-heading">Contact</h3>
                        <div class="footer-links">
                            <a href="mailto:terra@nextevolutionconsulting.com" class="footer-link">terra@nextevolutionconsulting.com</a>
                            <a href="tel:5551234567" class="footer-link">(555) 123-4567</a>
                            <span class="footer-link">123 Consulting Ave, Suite 100<br>San Francisco, CA 94107</span>
                        </div>
                    </div>
                </div>
                
                <div class="footer-bottom">
                    <p class="copyright">
                        © ${new Date().getFullYear()} Next Evolution Consulting. All rights reserved.
                        <span style="display:block;margin-top:0.25rem;font-size:0.85rem;">
                            Built by <a href="https://thefreewebsitewizards.com/?fbclid=PAZXh0bgNhZW0CMTEAAad0Jm-GNlXnPPJ1LVG1DBVBoUGdRHC5m3FFwUqGHjUfujAnDPDhsINN8mAv1A_aem_owWh2qpkEErFPYCqV9cPEg" class="footer-link" target="_blank" rel="noopener">The Free Website Wizards</a>
                        </span>
                    </p>
                    <div class="legal-links">
                        <a href="#" class="legal-link" data-legal="privacy">Privacy Policy</a>
                        <a href="#" class="legal-link" data-legal="terms">Terms of Service</a>
                        <a href="#" class="legal-link" data-legal="cookie">Cookie Policy</a>
                    </div>
                </div>
            </div>
        `;
        
        // Initialize feather icons manually for Shadow DOM
        this.shadowRoot.querySelectorAll('[data-feather]').forEach(el => {
            const iconName = el.getAttribute('data-feather');
            if (feather.icons[iconName]) {
                el.outerHTML = feather.icons[iconName].toSvg({
                    class: 'feather feather-' + iconName
                });
            }
        });

        const legalLinks = this.shadowRoot.querySelectorAll('.legal-link[data-legal]');
        legalLinks.forEach(link => {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                const type = link.getAttribute('data-legal');
                const modalId = type === 'privacy'
                    ? 'privacy-modal'
                    : type === 'terms'
                        ? 'terms-modal'
                        : type === 'cookie'
                            ? 'cookie-modal'
                            : null;
                if (!modalId) return;

                const modal = document.getElementById(modalId);
                if (modal) {
                    modal.classList.remove('hidden');
                }
            });
        });
    }
}

customElements.define('custom-footer', CustomFooter);
