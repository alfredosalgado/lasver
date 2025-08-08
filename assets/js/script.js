// Navegación móvil
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle del menú móvil
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Cerrar menú al hacer click en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(27, 54, 93, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.backgroundColor = '#1B365D';
        navbar.style.backdropFilter = 'none';
    }
});

// Smooth scrolling para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Altura del navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Animaciones al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observar elementos para animaciones
const animatedElements = document.querySelectorAll(
    '.service-card, .value-item, .testimonial-card, .about-content, .contact-content'
);

animatedElements.forEach(el => {
    observer.observe(el);
});

// Formulario de contacto
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obtener datos del formulario
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const message = formData.get('message');
    
    // Validación básica
    if (!name || !email || !phone || !message) {
        showNotification('Por favor, completa todos los campos.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Por favor, ingresa un email válido.', 'error');
        return;
    }
    
    // Simular envío del formulario
    showNotification('Enviando mensaje...', 'info');
    
    // Simular delay de envío
    setTimeout(() => {
        // Crear mensaje para WhatsApp
        const whatsappMessage = `Hola, soy ${name}. 

Email: ${email}
Teléfono: ${phone}

Mensaje: ${message}`;
        const whatsappURL = `https://wa.me/56989219705?text=${encodeURIComponent(whatsappMessage)}`;
        
        // Abrir WhatsApp
        window.open(whatsappURL, '_blank');
        
        // Limpiar formulario
        contactForm.reset();
        
        showNotification('¡Mensaje enviado! Te redirigimos a WhatsApp.', 'success');
    }, 1500);
});

// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Sistema de notificaciones
function showNotification(message, type = 'info') {
    // Remover notificación existente si la hay
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Crear nueva notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Estilos de la notificación
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        z-index: 10000;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
        font-family: 'Inter', sans-serif;
    `;
    
    // Colores según el tipo
    switch(type) {
        case 'success':
            notification.style.backgroundColor = '#d4edda';
            notification.style.color = '#155724';
            notification.style.border = '1px solid #c3e6cb';
            break;
        case 'error':
            notification.style.backgroundColor = '#f8d7da';
            notification.style.color = '#721c24';
            notification.style.border = '1px solid #f5c6cb';
            break;
        case 'info':
        default:
            notification.style.backgroundColor = '#d1ecf1';
            notification.style.color = '#0c5460';
            notification.style.border = '1px solid #bee5eb';
            break;
    }
    
    // Estilos del contenido
    const content = notification.querySelector('.notification-content');
    content.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
    `;
    
    // Estilos del botón cerrar
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        font-size: 20px;
        cursor: pointer;
        color: inherit;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    // Agregar al DOM
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Evento para cerrar
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // Auto-cerrar después de 5 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

// Efecto parallax removido para evitar que las secciones se oculten
// if (window.innerWidth > 768) {
//     window.addEventListener('scroll', () => {
//         const scrolled = window.pageYOffset;
//         const hero = document.querySelector('.hero');
//         if (hero) {
//             hero.style.transform = `translateY(${scrolled * 0.5}px)`;
//         }
//     });
// }

// Contador animado para estadísticas (si se agregan en el futuro)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        element.textContent = Math.floor(start);
        
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        }
    }, 16);
}

// Lazy loading para imágenes
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
}

// Mejorar accesibilidad del teclado
document.addEventListener('keydown', (e) => {
    // Cerrar menú móvil con Escape
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// Detectar si el usuario prefiere movimiento reducido
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
    // Deshabilitar animaciones para usuarios que prefieren movimiento reducido
    document.documentElement.style.setProperty('--transition', 'none');
}

// Función para manejar el resize de la ventana
window.addEventListener('resize', () => {
    // Cerrar menú móvil si se cambia a desktop
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// Preloader (opcional)
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 300);
    }
});

// Función para copiar texto al portapapeles
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('Texto copiado al portapapeles', 'success');
        });
    } else {
        // Fallback para navegadores más antiguos
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Texto copiado al portapapeles', 'success');
    }
}

// Agregar eventos de clic para copiar información de contacto
document.addEventListener('DOMContentLoaded', () => {
    // Hacer que los números de teléfono y emails sean copiables
    const contactItems = document.querySelectorAll('.contact-item p');
    contactItems.forEach(item => {
        if (item.textContent.includes('@') || item.textContent.includes('+56')) {
            item.style.cursor = 'pointer';
            item.title = 'Clic para copiar';
            item.addEventListener('click', () => {
                copyToClipboard(item.textContent.trim());
            });
        }
    });
});

// Función para detectar si el elemento está en viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Actualizar enlace activo en la navegación
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Escuchar scroll para actualizar navegación activa
window.addEventListener('scroll', updateActiveNavLink);

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Agregar clase para animaciones CSS
    document.body.classList.add('loaded');
    
    // Inicializar navegación activa
    updateActiveNavLink();
    
    // Agregar eventos de hover para mejorar UX
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Funcionalidad para botones flotantes
function initFloatingButtons() {
    const scrollTopBtn = document.querySelector('.scroll-top-btn');
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    
    // Mostrar/ocultar botón de scroll to top
    function toggleScrollTopButton() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    }
    
    // Scroll suave hacia arriba
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Event listeners
    if (scrollTopBtn) {
        window.addEventListener('scroll', toggleScrollTopButton);
        scrollTopBtn.addEventListener('click', scrollToTop);
    }
    
    // WhatsApp button functionality (ya tiene el href en HTML)
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', (e) => {
            // Agregar efecto de clic
            whatsappBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                whatsappBtn.style.transform = '';
            }, 150);
        });
    }
    
    // Inicializar estado del botón scroll
    toggleScrollTopButton();
}

// Inicializar botones flotantes cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Código existente...
    initFloatingButtons();
    initScrollDownArrow();
});

// Funcionalidad para flecha de scroll down
function initScrollDownArrow() {
    const scrollDownArrow = document.getElementById('scrollDownArrow');
    
    if (scrollDownArrow) {
        scrollDownArrow.addEventListener('click', () => {
            // Buscar la siguiente sección después del hero
            const heroSection = document.getElementById('inicio');
            const nextSection = heroSection.nextElementSibling;
            
            if (nextSection) {
                const offsetTop = nextSection.offsetTop - 70; // Altura del navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
        
        // Ocultar la flecha cuando se hace scroll
        window.addEventListener('scroll', () => {
            const heroHeight = document.getElementById('inicio').offsetHeight;
            const scrollPosition = window.scrollY;
            
            if (scrollPosition > heroHeight * 0.3) {
                scrollDownArrow.style.opacity = '0';
                scrollDownArrow.style.pointerEvents = 'none';
            } else {
                scrollDownArrow.style.opacity = '1';
                scrollDownArrow.style.pointerEvents = 'auto';
            }
        });
    }
}

console.log('🏗️ Constructora LASVER SPA - Sitio web cargado correctamente');
console.log('📞 Contacto: +56 9 8921 9705');
console.log('📧 Email: plastrav@lasver.cl');
console.log('🚀 Botones flotantes inicializados');
console.log('⬇️ Flecha de scroll down inicializada');