// Form switching functionality
function switchForm(formId) {
    // Remove active class from all forms
    document.querySelectorAll('.form-container').forEach(form => {
        form.classList.remove('active');
    });
    
    // Add active class to selected form
    setTimeout(() => {
        document.getElementById(formId).classList.add('active');
    }, 100);
}

// Password visibility toggle
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Show modal
function showModal(title, message) {
    const modal = document.getElementById('successModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modal.classList.add('active');
}

// Close modal
function closeModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('active');
}

// Show toast notification
function showToast(message, duration = 3000) {
    const toast = document.getElementById('errorToast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// Set loading state on button
function setButtonLoading(formId, loading) {
    const form = document.getElementById(formId);
    const button = form.querySelector('.btn-primary');
    
    if (loading) {
        button.classList.add('loading');
        button.disabled = true;
    } else {
        button.classList.remove('loading');
        button.disabled = false;
    }
}

// Validate email format
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate password strength
function validatePassword(password) {
    return password.length >= 6;
}

// Login form handler
document.getElementById('login').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const remember = document.getElementById('remember').checked;
    
    // Validation
    if (!email || !password) {
        showToast('Por favor completa todos los campos');
        return;
    }
    
    if (!validateEmail(email)) {
        showToast('Por favor ingresa un correo electrónico válido');
        return;
    }
    
    if (!validatePassword(password)) {
        showToast('La contraseña debe tener al menos 6 caracteres');
        return;
    }
    
    // Set loading state
    setButtonLoading('login', true);
    
    // Simulate API call
    try {
        await simulateApiCall({ email, password, remember });
        
        // Store session if remember is checked
        if (remember) {
            localStorage.setItem('userEmail', email);
            localStorage.setItem('rememberUser', 'true');
        } else {
            sessionStorage.setItem('userEmail', email);
        }
        
        showModal('¡Bienvenido!', 'Has iniciado sesión correctamente.');
        
        // Redirect after delay (simulated)
        setTimeout(() => {
            console.log('Redirigiendo al panel principal...');
            // window.location.href = '/dashboard';
        }, 2000);
        
    } catch (error) {
        showToast(error.message || 'Error al iniciar sesión');
    } finally {
        setButtonLoading('login', false);
    }
});

// Register form handler
document.getElementById('register').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const terms = document.getElementById('terms').checked;
    
    // Validation
    if (!username || !email || !password || !confirmPassword) {
        showToast('Por favor completa todos los campos');
        return;
    }
    
    if (username.length < 3) {
        showToast('El nombre de usuario debe tener al menos 3 caracteres');
        return;
    }
    
    if (!validateEmail(email)) {
        showToast('Por favor ingresa un correo electrónico válido');
        return;
    }
    
    if (!validatePassword(password)) {
        showToast('La contraseña debe tener al menos 6 caracteres');
        return;
    }
    
    if (password !== confirmPassword) {
        showToast('Las contraseñas no coinciden');
        return;
    }
    
    if (!terms) {
        showToast('Debes aceptar los términos y condiciones');
        return;
    }
    
    // Set loading state
    setButtonLoading('register', true);
    
    // Simulate API call
    try {
        await simulateApiCall({ 
            action: 'register', 
            username, 
            email, 
            password 
        });
        
        showModal('¡Cuenta Creada!', 'Tu cuenta ha sido creada exitosamente. Revisa tu correo para verificarla.');
        
        // Switch to login form after delay
        setTimeout(() => {
            switchForm('loginForm');
            // Pre-fill email
            document.getElementById('loginEmail').value = email;
        }, 2500);
        
    } catch (error) {
        showToast(error.message || 'Error al crear la cuenta');
    } finally {
        setButtonLoading('register', false);
    }
});

// Forgot password form handler
document.getElementById('forgot').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const email = document.getElementById('forgotEmail').value;
    
    // Validation
    if (!email) {
        showToast('Por favor ingresa tu correo electrónico');
        return;
    }
    
    if (!validateEmail(email)) {
        showToast('Por favor ingresa un correo electrónico válido');
        return;
    }
    
    // Set loading state
    setButtonLoading('forgot', true);
    
    // Simulate API call
    try {
        await simulateApiCall({ action: 'forgot-password', email });
        
        showModal('¡Correo Enviado!', 'Hemos enviado instrucciones de recuperación a tu correo electrónico.');
        
        // Switch to login form after delay
        setTimeout(() => {
            switchForm('loginForm');
        }, 2500);
        
    } catch (error) {
        showToast(error.message || 'Error al enviar el correo de recuperación');
    } finally {
        setButtonLoading('forgot', false);
    }
});

// Simulate API call (replace with actual API calls)
function simulateApiCall(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate different responses based on action
            if (data.action === 'register') {
                // Simulate existing user check
                if (data.email === 'existing@example.com') {
                    reject(new Error('Este correo electrónico ya está registrado'));
                    return;
                }
            }
            
            if (data.action === 'forgot-password') {
                // Simulate user not found
                if (data.email === 'notfound@example.com') {
                    reject(new Error('No existe una cuenta con este correo electrónico'));
                    return;
                }
            }
            
            if (data.email && data.password) {
                // Simulate login check
                if (data.email === 'test@example.com' && data.password === 'wrong') {
                    reject(new Error('Correo electrónico o contraseña incorrectos'));
                    return;
                }
            }
            
            // Success case
            resolve({ success: true, message: 'Operación exitosa' });
        }, 1500); // Simulate network delay
    });
}

// Check for remembered user on page load
document.addEventListener('DOMContentLoaded', function() {
    const rememberedEmail = localStorage.getItem('userEmail');
    const rememberUser = localStorage.getItem('rememberUser');
    
    if (rememberedEmail && rememberUser === 'true') {
        document.getElementById('loginEmail').value = rememberedEmail;
        document.getElementById('remember').checked = true;
    }
    
    // Check for session
    const sessionEmail = sessionStorage.getItem('userEmail');
    if (sessionEmail && !rememberedEmail) {
        document.getElementById('loginEmail').value = sessionEmail;
    }
    
    // Add input animations
    addInputAnimations();
    
    // Add keyboard navigation
    addKeyboardNavigation();
});

// Add input animations and effects
function addInputAnimations() {
    const inputs = document.querySelectorAll('input[type="email"], input[type="password"], input[type="text"]');
    
    inputs.forEach(input => {
        // Add focus effects
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
        
        // Add real-time validation
        input.addEventListener('input', function() {
            if (this.type === 'email') {
                if (this.value && !validateEmail(this.value)) {
                    this.style.borderColor = 'rgba(244, 67, 54, 0.5)';
                } else {
                    this.style.borderColor = '';
                }
            }
            
            if (this.id === 'confirmPassword') {
                const password = document.getElementById('registerPassword').value;
                if (this.value && this.value !== password) {
                    this.style.borderColor = 'rgba(244, 67, 54, 0.5)';
                } else {
                    this.style.borderColor = '';
                }
            }
        });
    });
}

// Add keyboard navigation
function addKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Escape key closes modal
        if (e.key === 'Escape') {
            closeModal();
        }
        
        // Enter key in forms
        if (e.key === 'Enter') {
            const activeElement = document.activeElement;
            const form = activeElement.closest('form');
            if (form) {
                const submitButton = form.querySelector('.btn-primary');
                if (submitButton && !submitButton.disabled) {
                    submitButton.click();
                }
            }
        }
        
        // Tab navigation between forms
        if (e.key === 'Tab' && e.ctrlKey) {
            e.preventDefault();
            const activeForm = document.querySelector('.form-container.active');
            const allForms = Array.from(document.querySelectorAll('.form-container'));
            const currentIndex = allForms.indexOf(activeForm);
            const nextIndex = (currentIndex + 1) % allForms.length;
            switchForm(allForms[nextIndex].id);
        }
    });
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Handle page visibility change
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden, pause animations
        document.body.style.animationPlayState = 'paused';
    } else {
        // Page is visible, resume animations
        document.body.style.animationPlayState = 'running';
    }
});

// Add network status monitoring
window.addEventListener('online', function() {
    showToast('Conexión restablecida', 2000);
});

window.addEventListener('offline', function() {
    showToast('Sin conexión a internet', 3000);
});

// Add beforeunload handler for forms
window.addEventListener('beforeunload', function(e) {
    const forms = document.querySelectorAll('.auth-form');
    let hasUnsavedChanges = false;
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input');
        inputs.forEach(input => {
            if (input.value) {
                hasUnsavedChanges = true;
            }
        });
    });
    
    if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = 'Tienes cambios sin guardar. ¿Estás seguro de que quieres salir?';
    }
});

// Performance optimization: Debounce function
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

// Add resize handler with debounce
const handleResize = debounce(function() {
    // Adjust layout for different screen sizes
    const width = window.innerWidth;
    if (width < 480) {
        document.body.classList.add('mobile');
    } else {
        document.body.classList.remove('mobile');
    }
}, 250);

window.addEventListener('resize', handleResize);

// Initialize on load
handleResize();
