// Arena Sync Landing Page - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Elementos do DOM
    const header = document.querySelector('.header');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const ctaButtons = document.querySelectorAll('.btn');
    
    // Smooth scroll para links de navegação
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Menu mobile toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Fechar menu mobile ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
    
    // Header scroll effect
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide/show header on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Intersection Observer para animações
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    const animateElements = document.querySelectorAll('.feature-card, .pricing-card, .benefit-item, .stat');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Contador animado para estatísticas
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start) + (element.textContent.includes('+') ? '+' : '');
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + (element.textContent.includes('+') ? '+' : '');
            }
        }
        
        updateCounter();
    }
    
    // Animar contadores quando visíveis
    const statNumbers = document.querySelectorAll('.stat-number');
    const statObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const text = entry.target.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                
                if (number) {
                    animateCounter(entry.target, number);
                    statObserver.unobserve(entry.target);
                }
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        statObserver.observe(stat);
    });
    
    // Parallax effect para o dashboard mockup
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const dashboardMockup = document.querySelector('.dashboard-mockup');
        
        if (dashboardMockup) {
            const rate = scrolled * -0.5;
            dashboardMockup.style.transform = `translateY(${rate}px) perspective(1000px) rotateY(-5deg) rotateX(5deg)`;
        }
    });
    
    // Hover effects para cards
    const cards = document.querySelectorAll('.feature-card, .pricing-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Efeito de digitação para o título principal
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
    
    // Aplicar efeito de digitação ao título se estiver visível
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const titleObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const originalText = entry.target.textContent;
                    typeWriter(entry.target, originalText, 50);
                    titleObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        titleObserver.observe(heroTitle);
    }
    
    // Simulação de dados em tempo real no dashboard mockup
    function updateMockupData() {
        const statValue = document.querySelector('.stat-value');
        const statDesc = document.querySelector('.stat-desc');
        
        if (statValue && statDesc) {
            const currentValue = parseInt(statValue.textContent);
            const newValue = currentValue + Math.floor(Math.random() * 3);
            statValue.textContent = newValue;
        }
    }
    
    // Atualizar dados a cada 5 segundos
    setInterval(updateMockupData, 5000);
    
    // Formulário de contato (simulado)
    const contactForms = document.querySelectorAll('form');
    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simular envio
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = 'Enviado!';
                submitBtn.style.backgroundColor = '#28CA42';
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.backgroundColor = '';
                    form.reset();
                }, 2000);
            }, 1500);
        });
    });
    
    // Modal para demonstração
    function createModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <h2>Agendar Demonstração</h2>
                <p>Preencha o formulário abaixo e nossa equipe entrará em contato em até 24 horas.</p>
                <form class="demo-form">
                    <div class="form-group">
                        <input type="text" placeholder="Seu nome" required>
                    </div>
                    <div class="form-group">
                        <input type="email" placeholder="Seu email" required>
                    </div>
                    <div class="form-group">
                        <input type="tel" placeholder="Seu telefone" required>
                    </div>
                    <div class="form-group">
                        <select required>
                            <option value="">Tamanho da sua arena</option>
                            <option value="pequena">1-2 quadras</option>
                            <option value="media">3-5 quadras</option>
                            <option value="grande">6+ quadras</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-primary btn-full">Agendar Demonstração</button>
                </form>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Estilos do modal
        const modalStyles = document.createElement('style');
        modalStyles.textContent = `
            .modal {
                display: none;
                position: fixed;
                z-index: 2000;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(5px);
            }
            
            .modal-content {
                background-color: white;
                margin: 5% auto;
                padding: 2rem;
                border-radius: 1rem;
                width: 90%;
                max-width: 500px;
                position: relative;
                animation: modalSlideIn 0.3s ease;
            }
            
            @keyframes modalSlideIn {
                from {
                    opacity: 0;
                    transform: translateY(-50px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .modal-close {
                position: absolute;
                right: 1rem;
                top: 1rem;
                font-size: 2rem;
                cursor: pointer;
                color: #666;
            }
            
            .modal-close:hover {
                color: #FF6B35;
            }
            
            .demo-form {
                margin-top: 1.5rem;
            }
            
            .form-group {
                margin-bottom: 1rem;
            }
            
            .form-group input,
            .form-group select {
                width: 100%;
                padding: 0.75rem;
                border: 2px solid #E5E7EB;
                border-radius: 0.5rem;
                font-size: 1rem;
                transition: border-color 0.3s ease;
            }
            
            .form-group input:focus,
            .form-group select:focus {
                outline: none;
                border-color: #FF6B35;
            }
        `;
        document.head.appendChild(modalStyles);
        
        return modal;
    }
    
    // Abrir modal para botões de demonstração
    const demoButtons = document.querySelectorAll('button:contains("Demonstração"), button:contains("Agendar")');
    let modal = null;
    
    // Função auxiliar para verificar se o texto contém uma string
    function containsText(element, text) {
        return element.textContent.toLowerCase().includes(text.toLowerCase());
    }
    
    // Adicionar event listeners para botões de demonstração
    document.querySelectorAll('button').forEach(button => {
        if (containsText(button, 'Demonstração') || containsText(button, 'Agendar')) {
            button.addEventListener('click', function() {
                if (!modal) {
                    modal = createModal();
                }
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            });
        }
    });
    
    // Fechar modal
    document.addEventListener('click', function(e) {
        if (modal && (e.target === modal || e.target.classList.contains('modal-close'))) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Fechar modal com ESC
    document.addEventListener('keydown', function(e) {
        if (modal && e.key === 'Escape') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Lazy loading para imagens (se houver)
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
    
    // Performance: Debounce para eventos de scroll
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Aplicar debounce aos eventos de scroll
    const debouncedScrollHandler = debounce(function() {
        // Código de scroll otimizado aqui
    }, 10);
    
    window.addEventListener('scroll', debouncedScrollHandler);
    
    // Analytics tracking (simulado)
    function trackEvent(eventName, properties = {}) {
        console.log('Event tracked:', eventName, properties);
        // Aqui você integraria com Google Analytics, Mixpanel, etc.
    }
    
    // Track clicks em CTAs
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            trackEvent('cta_click', {
                button_text: this.textContent.trim(),
                button_class: this.className,
                section: this.closest('section')?.className || 'unknown'
            });
        });
    });
    
    // Track scroll depth
    let maxScrollDepth = 0;
    window.addEventListener('scroll', debounce(function() {
        const scrollDepth = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        if (scrollDepth > maxScrollDepth) {
            maxScrollDepth = scrollDepth;
            if (maxScrollDepth % 25 === 0) { // Track a cada 25%
                trackEvent('scroll_depth', { depth: maxScrollDepth });
            }
        }
    }, 100));
    
    // Inicialização completa
    console.log('Arena Sync Landing Page carregada com sucesso!');
    
    // Adicionar classe de carregamento completo
    document.body.classList.add('loaded');
});

// CSS adicional para animações
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .loaded .hero-title {
        animation: fadeInUp 0.8s ease forwards;
    }
    
    .loaded .hero-subtitle {
        animation: fadeInUp 0.8s ease 0.2s forwards;
        opacity: 0;
    }
    
    .loaded .hero-cta {
        animation: fadeInUp 0.8s ease 0.4s forwards;
        opacity: 0;
    }
    
    .loaded .hero-stats {
        animation: fadeInUp 0.8s ease 0.6s forwards;
        opacity: 0;
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    .header.scrolled {
        background-color: rgba(255, 255, 255, 0.98);
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
    }
    
    .nav-menu.active {
        display: flex;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background-color: white;
        flex-direction: column;
        padding: 1rem;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        border-radius: 0 0 1rem 1rem;
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            display: none;
        }
    }
`;
document.head.appendChild(additionalStyles);
