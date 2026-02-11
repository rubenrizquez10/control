document.addEventListener('DOMContentLoaded', function() {
    // Variables globales
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    let userName = localStorage.getItem('userName') || '';

    // Referencias a elementos
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const submitLoginBtn = document.getElementById('submitLoginBtn');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const nav = document.querySelector('.nav');
    const headerActions = document.querySelector('.header-actions');
    const userNameDisplay = document.getElementById('userNameDisplay');

    // Referencias para registro
    const registerModal = document.getElementById('registerModal');
    const closeRegisterModalBtn = document.getElementById('closeRegisterModalBtn');
    const submitRegisterBtn = document.getElementById('submitRegisterBtn');
    const showRegisterLink = document.getElementById('showRegisterLink');
    const showLoginLink = document.getElementById('showLoginLink');
    const registerNameInput = document.getElementById('registerName');
    const registerEmailInput = document.getElementById('registerEmail');
    const registerPasswordInput = document.getElementById('registerPassword');
    const registerPasswordConfirmInput = document.getElementById('registerPasswordConfirm');
    const acceptTermsCheckbox = document.getElementById('acceptTerms');

    // Actualizar UI según estado de login
    updateLoginUI();
    updateCartUI();

    function updateLoginUI() {
        if (isLoggedIn) {
            userNameDisplay.innerHTML = `<i class="fas fa-user-circle"></i> ${userName}`;
            loginBtn.onclick = logout;
        } else {
            userNameDisplay.innerHTML = 'Iniciar Sesión';
            loginBtn.onclick = () => {
                loginModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            };
        }
    }

    function logout() {
        if (confirm('¿Deseas cerrar sesión?')) {
            isLoggedIn = false;
            userName = '';
            localStorage.setItem('isLoggedIn', 'false');
            localStorage.removeItem('userName');
            updateLoginUI();
            alert('Sesión cerrada exitosamente');
        }
    }

    mobileMenuBtn.addEventListener('click', function() {
        nav.classList.toggle('active');
        headerActions.classList.toggle('active');
        this.classList.toggle('active');
    });

    closeModalBtn.addEventListener('click', function() {
        loginModal.classList.remove('active');
        document.body.style.overflow = '';
    });

    loginModal.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            loginModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    submitLoginBtn.addEventListener('click', function() {
        const email = emailInput.value;
        const password = passwordInput.value;
        
        if (!email || !password) {
            alert('Por favor complete todos los campos');
            return;
        }
        
        if (!isValidEmail(email)) {
            alert('Por favor ingrese un correo electrónico válido');
            return;
        }
        
        if (password.length < 6) {
            alert('La contraseña debe tener al menos 6 caracteres');
            return;
        }
        
        // Simular login exitoso
        isLoggedIn = true;
        userName = email.split('@')[0];
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', userName);
        
        loginModal.classList.remove('active');
        document.body.style.overflow = '';
        
        emailInput.value = '';
        passwordInput.value = '';
        
        updateLoginUI();
        alert('¡Inicio de sesión exitoso!');
    });

    emailInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            submitLoginBtn.click();
        }
    });

    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            submitLoginBtn.click();
        }
    });

    // Event listeners para registro
    showRegisterLink.addEventListener('click', function(e) {
        e.preventDefault();
        loginModal.classList.remove('active');
        registerModal.classList.add('active');
    });

    showLoginLink.addEventListener('click', function(e) {
        e.preventDefault();
        registerModal.classList.remove('active');
        loginModal.classList.add('active');
    });

    closeRegisterModalBtn.addEventListener('click', function() {
        registerModal.classList.remove('active');
        document.body.style.overflow = '';
    });

    registerModal.addEventListener('click', function(e) {
        if (e.target === registerModal) {
            registerModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    submitRegisterBtn.addEventListener('click', function() {
        const name = registerNameInput.value.trim();
        const email = registerEmailInput.value.trim();
        const password = registerPasswordInput.value;
        const passwordConfirm = registerPasswordConfirmInput.value;
        
        if (!name || !email || !password || !passwordConfirm) {
            alert('Por favor complete todos los campos');
            return;
        }
        
        if (!isValidEmail(email)) {
            alert('Por favor ingrese un correo electrónico válido');
            return;
        }
        
        if (password.length < 6) {
            alert('La contraseña debe tener al menos 6 caracteres');
            return;
        }
        
        if (password !== passwordConfirm) {
            alert('Las contraseñas no coinciden');
            return;
        }
        
        if (!acceptTermsCheckbox.checked) {
            alert('Debes aceptar los términos y condiciones');
            return;
        }
        
        // Simular registro exitoso
        isLoggedIn = true;
        userName = name;
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', userName);
        localStorage.setItem('userEmail', email);
        
        registerModal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Limpiar formulario
        registerNameInput.value = '';
        registerEmailInput.value = '';
        registerPasswordInput.value = '';
        registerPasswordConfirmInput.value = '';
        acceptTermsCheckbox.checked = false;
        
        updateLoginUI();
        alert(`¡Bienvenido ${userName}! Tu cuenta ha sido creada exitosamente.`);
    });

    registerPasswordConfirmInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            submitRegisterBtn.click();
        }
    });

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Funciones del carrito
    window.addToCart = function(name, price, image) {
        const existingItem = cart.find(item => item.name === name);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: name,
                price: price,
                image: image,
                quantity: 1
            });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
        
        // Mostrar notificación
        showNotification('Producto agregado al carrito');
    };

    window.removeFromCart = function(index) {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
    };

    window.updateQuantity = function(index, change) {
        cart[index].quantity += change;
        
        if (cart[index].quantity <= 0) {
            removeFromCart(index);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
        }
    };

    window.toggleCart = function() {
        const cartModal = document.getElementById('cartModal');
        cartModal.classList.toggle('active');
        if (cartModal.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    function updateCartUI() {
        const cartCount = document.getElementById('cartCount');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Tu carrito está vacío</p>
                </div>
            `;
            cartTotal.textContent = '0.00';
        } else {
            cartItems.innerHTML = cart.map((item, index) => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${index})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `).join('');
            
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotal.textContent = total.toFixed(2);
        }
    }

    window.checkout = function() {
        if (cart.length === 0) {
            alert('Tu carrito está vacío');
            return;
        }
        
        if (!isLoggedIn) {
            alert('Debes iniciar sesión para realizar una compra');
            toggleCart();
            loginBtn.click();
            return;
        }
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        alert(`¡Compra realizada con éxito!\nTotal: $${total.toFixed(2)}\n\nGracias por tu compra, ${userName}!`);
        
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
        toggleCart();
    };

    // Funciones de vender
    window.checkLoginAndSell = function() {
        if (!isLoggedIn) {
            alert('Debes iniciar sesión para vender productos');
            loginBtn.click();
        } else {
            document.getElementById('sellModal').classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeSellModal = function() {
        document.getElementById('sellModal').classList.remove('active');
        document.body.style.overflow = '';
    };

    window.submitProduct = function() {
        const name = document.getElementById('productName').value;
        const price = document.getElementById('productPrice').value;
        const category = document.getElementById('productCategory').value;
        const description = document.getElementById('productDescription').value;
        const image = document.getElementById('productImage').value;
        
        if (!name || !price || !category || !description || !image) {
            alert('Por favor completa todos los campos');
            return;
        }
        
        if (price <= 0) {
            alert('El precio debe ser mayor a 0');
            return;
        }
        
        // Simular publicación exitosa
        alert(`¡Producto publicado exitosamente!\n\nNombre: ${name}\nPrecio: $${price}\nCategoría: ${category}\n\nTu producto aparecerá en el marketplace y los compradores podrán verlo de inmediato.`);
        
        // Limpiar formulario
        document.getElementById('productName').value = '';
        document.getElementById('productPrice').value = '';
        document.getElementById('productCategory').value = '';
        document.getElementById('productDescription').value = '';
        document.getElementById('productImage').value = '';
        
        closeSellModal();
    };

    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'success-message';
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.zIndex = '10000';
        notification.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Función para filtrar y mostrar ofertas
    window.scrollToOffers = function() {
        const storesSection = document.getElementById('tiendas');
        if (storesSection) {
            const offsetTop = storesSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        
        // Filtrar solo productos con oferta
        setTimeout(() => {
            const productCards = document.querySelectorAll('.product-card');
            
            productCards.forEach(card => {
                const badge = card.querySelector('.product-badge');
                if (badge && badge.textContent === 'Oferta') {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        }, 500);
    };

    // Función para mostrar todos los productos
    window.showAllProducts = function() {
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach(card => {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.5s ease';
        });
        showNotification('Mostrando todos los productos');
    };

    // Función para filtrar por categoría
    window.filterByCategory = function(category) {
        const storesSection = document.getElementById('tiendas');
        if (storesSection) {
            const offsetTop = storesSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        
        setTimeout(() => {
            const productCards = document.querySelectorAll('.product-card');
            let found = false;
            
            productCards.forEach(card => {
                const productCategory = card.querySelector('.product-category');
                if (productCategory && productCategory.textContent === category) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease';
                    found = true;
                } else {
                    card.style.display = 'none';
                }
            });
            
            if (!found) {
                showNotification('No hay productos en esta categoría');
                showAllProducts();
            }
        }, 500);
    };

    // Resto del código original...

    const storeCards = document.querySelectorAll('.store-card');
    storeCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.store-btn')) {
                console.log('Tienda seleccionada:', this.querySelector('h3').textContent);
            }
        });
    });

    const storeButtons = document.querySelectorAll('.store-btn');
    storeButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const storeName = this.closest('.store-card').querySelector('h3').textContent;
            console.log('Ver tienda:', storeName);
            alert(`Redirigiendo a la tienda: ${storeName}`);
        });
    });

    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            console.log('Buscando:', searchTerm);
            
            if (searchTerm.length > 2) {
                const filteredStores = Array.from(storeCards).filter(card => {
                    return card.querySelector('h3').textContent.toLowerCase().includes(searchTerm) ||
                           card.querySelector('p').textContent.toLowerCase().includes(searchTerm);
                });
                
                console.log('Tiendas filtradas:', filteredStores.length);
                
                storeCards.forEach(card => {
                    if (filteredStores.includes(card)) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeIn 0.3s ease';
                    } else {
                        card.style.display = 'none';
                    }
                });
            } else {
                storeCards.forEach(card => {
                    card.style.display = 'block';
                });
            }
        });
    }

    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(scrollToTopBtn);

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    const heroBtn = document.querySelector('.hero-actions .btn-primary');
    if (heroBtn) {
        heroBtn.addEventListener('click', function() {
            const storesSection = document.getElementById('tiendas');
            if (storesSection) {
                const offsetTop = storesSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }

    const createAccountBtn = document.querySelector('.cta-actions .btn-primary');
    if (createAccountBtn) {
        createAccountBtn.addEventListener('click', function() {
            console.log('Crear nueva cuenta');
            alert('¡Funcionalidad de registro próximamente disponible!');
        });
    }

    const sellNowBtn = document.querySelector('.header-actions .btn-primary');
    if (sellNowBtn) {
        sellNowBtn.addEventListener('click', function() {
            console.log('Vender ahora');
            alert('¡Registra tu tienda y comienza a vender!');
        });
    }

    const howItWorksBtn = document.querySelector('.hero-actions .btn-secondary');
    if (howItWorksBtn) {
        howItWorksBtn.addEventListener('click', function() {
            console.log('Cómo funciona');
            alert('1. Explora tiendas locales\n2. Selecciona productos\n3. Compra seguro\n4. Recibe en casa');
        });
    }

    const seeMoreBtn = document.querySelector('.cta-actions .btn-secondary');
    if (seeMoreBtn) {
        seeMoreBtn.addEventListener('click', function() {
            console.log('Saber más');
            alert('Shopy San conecta vendedores y compradores de forma segura.');
        });
    }

    const animatedElements = document.querySelectorAll('.feature-card, .category-card, .store-card, .testimonial-card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    const testimonials = document.querySelectorAll('.testimonial-card');
    testimonials.forEach((testimonial, index) => {
        testimonial.style.animationDelay = `${index * 0.1}s`;
    });

    function addLoadingAnimation() {
        const storeButtons = document.querySelectorAll('.store-btn');
        storeButtons.forEach(btn => {
            btn.addEventListener('click', function(e) {
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cargando...';
                this.disabled = true;
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.disabled = false;
                }, 2000);
            });
        });
    }

    addLoadingAnimation();

    window.addEventListener('load', function() {
        console.log('Shopy San - Plataforma de Comercio Local');
        console.log('© 2025 Todos los derechos reservados');
        
        const fadeInElements = document.querySelectorAll('.hero-content, .section-title');
        fadeInElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
        });
        
        setTimeout(() => {
            fadeInElements.forEach(el => {
                el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            });
        }, 100);
    });
});

window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        const loginModal = document.getElementById('loginModal');
        if (loginModal && loginModal.classList.contains('active')) {
            loginModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        console.log('Página visible');
    }
});

window.addEventListener('beforeunload', function(e) {
    e.preventDefault();
    e.returnValue = '¿Estás seguro que quieres salir?';
});

document.addEventListener('contextmenu', function(e) {
    if (e.target.tagName === 'IMG' || e.target.closest('.store-card')) {
        e.preventDefault();
    }
});

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            console.log('Swipe izquierda');
        } else {
            console.log('Swipe derecha');
        }
    }
}