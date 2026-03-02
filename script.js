// script.js

// ============================================
// CONSTANTES Y VARIABLES GLOBALES
// ============================================

// Paleta de colores
const COLORS = {
    primary: '#7772ff',
    secondary: '#ff7400',
    accent: '#cef13b',
    highlight: '#ff9cdc'
};

// Elementos del DOM
const clientLoginContainer = document.getElementById('client-login-container');
const clientPanel = document.getElementById('client-panel');
const adminLoginModal = document.getElementById('admin-login-modal');
const adminPanel = document.getElementById('admin-panel');
const loginTabBtn = document.getElementById('login-tab');
const registerTabBtn = document.getElementById('register-tab');
const clientLoginForm = document.getElementById('client-login-form');
const clientRegisterForm = document.getElementById('client-register-form');
const adminLoginForm = document.getElementById('admin-login-form');
const closeAdminModalBtn = document.getElementById('close-admin-modal');
const generateReceiptBtn = document.getElementById('generate-receipt');
const receiptModal = document.getElementById('receipt-modal');
const closeReceiptModalBtn = document.getElementById('close-receipt-modal');
const sendWhatsappBtn = document.getElementById('send-whatsapp');
const adminLogoutBtn = document.getElementById('admin-logout');
const clientLogoutBtn = document.getElementById('client-logout');
const backToClientBtn = document.getElementById('back-to-client');
const clearSelectionBtn = document.getElementById('clear-selection');
const editModal = document.getElementById('edit-modal');
const closeEditModalBtn = document.getElementById('close-edit-modal');
const saveEditBtn = document.getElementById('save-edit');
const cancelEditBtn = document.getElementById('cancel-edit');
const deleteItemBtn = document.getElementById('delete-item');
const addSectionBtn = document.getElementById('add-section');
const addDivisionBtn = document.getElementById('add-division');
const addServiceBtn = document.getElementById('add-service');
const clientNameDisplay = document.getElementById('client-name-display');
const servicesCatalog = document.getElementById('services-catalog');
const selectedServicesList = document.getElementById('selected-services-list');
const totalAmountDisplay = document.getElementById('total-amount');

// Modales de cantidad
const quantityModal = document.getElementById('quantity-modal');
const closeQuantityModalBtn = document.getElementById('close-quantity-modal');
const quantityServiceName = document.getElementById('quantity-service-name');
const quantityServiceDescription = document.getElementById('quantity-service-description');
const quantityUnitPrice = document.getElementById('quantity-unit-price');
const quantityInput = document.getElementById('quantity-input');
const decreaseQuantityBtn = document.getElementById('decrease-quantity');
const increaseQuantityBtn = document.getElementById('increase-quantity');
const quantityTotalPrice = document.getElementById('quantity-total-price');
const confirmQuantityBtn = document.getElementById('confirm-quantity');
const cancelQuantityBtn = document.getElementById('cancel-quantity');

// Estado de la aplicación
let appState = {
    currentUser: null,
    isAdmin: false,
    selectedServices: [],
    currentReceipt: null,
    editingItem: null,
    editingType: null,
    quantityService: null,
    quantityQuantity: 1
};

// Datos iniciales (se cargarán/guardarán en localStorage)
let appData = {
    clients: [],
    admins: [],
    sections: [],
    divisions: [],
    services: [],
    receipts: []
};

// ============================================
// FUNCIONES DE INICIALIZACIÓN
// ============================================

// Cargar datos del localStorage
async function loadData() {
    try {
        // Intentar cargar datos del localStorage
        const savedData = localStorage.getItem('affinityAppData');
        if (savedData) {
            appData = JSON.parse(savedData);
            console.log('Datos cargados desde localStorage');
        } else {
            // Si no existe, cargar datos iniciales del archivo data.json
            await loadDataFromJSON();
        }
    } catch (error) {
        console.error('Error al cargar datos:', error);
        await loadInitialData();
    }
}

// Cargar datos desde archivo JSON inicial
async function loadDataFromJSON() {
    try {
        const response = await fetch('data.json');
        if (response.ok) {
            appData = await response.json();
            console.log('Datos cargados desde data.json');
            // Guardar en localStorage para persistencia
            await saveData();
        } else {
            await loadInitialData();
        }
    } catch (error) {
        console.error('Error al cargar data.json:', error);
        await loadInitialData();
    }
}

// Cargar datos iniciales
async function loadInitialData() {
    // Datos iniciales de administradores
    appData.admins = [
        {
            id: 1,
            username: 'admin',
            password: 'admin123'
        }
    ];

    // Datos iniciales de secciones
    appData.sections = [
        {
            id: 1,
            name: 'SOCIAL MEDIA',
            icon: 'fas fa-hashtag',
            description: 'Servicios de redes sociales',
            order: 1
        },
        {
            id: 2,
            name: 'BRANDING',
            icon: 'fas fa-palette',
            description: 'Servicios de identidad visual',
            order: 2
        },
        {
            id: 3,
            name: 'DISEÑO DE ETIQUETAS Y EMPAQUES',
            icon: 'fas fa-tag',
            description: 'Diseño de etiquetas y empaques',
            order: 3
        },
        {
            id: 4,
            name: 'WEB DESIGN',
            icon: 'fas fa-laptop-code',
            description: 'Diseño y desarrollo web',
            order: 4
        },
        {
            id: 5,
            name: 'ANIMACIÓN CON IA',
            icon: 'fas fa-robot',
            description: 'Animaciones con inteligencia artificial',
            order: 5
        },
        {
            id: 6,
            name: 'ILUSTRACIÓN',
            icon: 'fas fa-paint-brush',
            description: 'Servicios de ilustración',
            order: 6
        },
        {
            id: 7,
            name: 'CAPACITACIONES',
            icon: 'fas fa-chalkboard-teacher',
            description: 'Cursos y capacitaciones',
            order: 7
        }
    ];

    // Datos iniciales de divisiones
    appData.divisions = [
        {
            id: 1,
            name: 'Diseño y creación de contenido visual',
            sectionId: 1,
            order: 1,
            description: 'Diseño de contenido visual para redes sociales'
        },
        {
            id: 2,
            name: 'Gestión y administración de redes sociales',
            sectionId: 1,
            order: 2,
            description: 'Gestión y administración completa de redes'
        },
        {
            id: 3,
            name: 'Auditoría y estrategia',
            sectionId: 1,
            order: 3,
            description: 'Auditoría y estrategia de redes sociales'
        },
        {
            id: 4,
            name: 'Producción de video y fotografía',
            sectionId: 1,
            order: 4,
            description: 'Producción de video y fotografía para redes'
        },
        {
            id: 5,
            name: 'Publicidad en Facebook & Instagram Ads',
            sectionId: 1,
            order: 5,
            description: 'Publicidad y anuncios en redes sociales'
        },
        {
            id: 6,
            name: 'Identidad Corporativa',
            sectionId: 2,
            order: 1,
            description: 'Desarrollo de identidad corporativa'
        }
    ];

    // Datos iniciales de servicios
    appData.services = [
        {
            id: 1,
            name: 'Post / Historia animada o estática',
            description: 'Diseño de post o historia para redes sociales',
            price: 250,
            divisionId: 1,
            sectionId: 1,
            type: 'individual',
            order: 1,
            hasQuantity: true,
            quantityLabel: 'cantidad de posts'
        },
        {
            id: 2,
            name: 'Carrusel (3–6 diapositivas)',
            description: 'Diseño de carrusel para Instagram',
            price: 450,
            divisionId: 1,
            sectionId: 1,
            type: 'individual',
            order: 2,
            hasQuantity: false
        },
        {
            id: 3,
            name: 'Portada o destacado de perfil',
            description: 'Diseño de portada o destacado para perfil',
            price: 150,
            divisionId: 1,
            sectionId: 1,
            type: 'individual',
            order: 3,
            hasQuantity: false
        },
        {
            id: 4,
            name: 'Copywriting visual',
            description: 'Redacción de textos para contenido visual',
            price: 80,
            divisionId: 1,
            sectionId: 1,
            type: 'individual',
            order: 4,
            hasQuantity: true,
            quantityLabel: 'cantidad de copies'
        },
        {
            id: 5,
            name: 'Adaptación a otras plataformas',
            description: 'Adaptación de contenido para diferentes plataformas',
            price: 100,
            divisionId: 1,
            sectionId: 1,
            type: 'individual',
            order: 5,
            hasQuantity: false
        },
        {
            id: 6,
            name: 'Básico: 10 posts',
            description: 'Paquete básico de 10 posts para redes sociales',
            price: 2000,
            divisionId: 1,
            sectionId: 1,
            type: 'package',
            order: 6,
            hasQuantity: false
        },
        {
            id: 7,
            name: 'Profesional: 15 posts + 5 carruseles + copies',
            description: 'Paquete profesional con posts, carruseles y copies',
            price: 3800,
            divisionId: 1,
            sectionId: 1,
            type: 'package',
            order: 7,
            hasQuantity: false
        },
        {
            id: 8,
            name: 'Premium: 20 posts + 5 carruseles + 5 historias',
            description: 'Paquete premium con posts, carruseles e historias',
            price: 5500,
            divisionId: 1,
            sectionId: 1,
            type: 'package',
            order: 8,
            hasQuantity: false
        },
        {
            id: 9,
            name: 'Planificación y calendario',
            description: 'Planificación de contenido y calendario editorial',
            price: 800,
            divisionId: 2,
            sectionId: 1,
            type: 'individual',
            order: 1,
            hasQuantity: false
        },
        {
            id: 10,
            name: 'Programación y publicación',
            description: 'Programación y publicación de contenido en redes',
            price: 700,
            divisionId: 2,
            sectionId: 1,
            type: 'individual',
            order: 2,
            hasQuantity: false
        },
        {
            id: 11,
            name: 'Identidad visual completa',
            description: 'Desarrollo completo de identidad visual',
            price: 4000,
            divisionId: 6,
            sectionId: 2,
            type: 'individual',
            order: 1,
            hasQuantity: false
        },
        {
            id: 12,
            name: 'Rediseño de marca',
            description: 'Rediseño y actualización de marca existente',
            price: 2500,
            divisionId: 6,
            sectionId: 2,
            type: 'individual',
            order: 2,
            hasQuantity: false
        }
    ];

    // Guardar datos iniciales
    await saveData();
}

// Guardar datos en localStorage
async function saveData() {
    try {
        // Guardar datos en localStorage
        localStorage.setItem('affinityAppData', JSON.stringify(appData));
        
        console.log('Datos guardados correctamente en localStorage');
        return true;
    } catch (error) {
        console.error('Error al guardar datos:', error);
        // Intentar con método alternativo
        try {
            // Guardar en sessionStorage como backup
            sessionStorage.setItem('affinityAppDataBackup', JSON.stringify(appData));
        } catch (e) {
            console.error('Error en backup:', e);
        }
        return false;
    }
}

// ============================================
// FUNCIONES DE AUTENTICACIÓN
// ============================================

// Registrar nuevo cliente
async function registerClient(name, email, password) {
    // Verificar si el cliente ya existe
    const existingClient = appData.clients.find(client => client.email === email);
    if (existingClient) {
        return { success: false, message: 'Ya existe un cliente con este correo electrónico' };
    }

    // Crear nuevo cliente
    const newClient = {
        id: Date.now(),
        name,
        email,
        password,
        registrationDate: new Date().toISOString().split('T')[0],
        receipts: []
    };

    // Agregar cliente a los datos
    appData.clients.push(newClient);
    await saveData();

    return { success: true, client: newClient };
}

// Iniciar sesión como cliente
function loginClient(email, password) {
    const client = appData.clients.find(c => c.email === email && c.password === password);
    if (!client) {
        return { success: false, message: 'Correo electrónico o contraseña incorrectos' };
    }

    return { success: true, client };
}

// Iniciar sesión como administrador
function loginAdmin(username, password) {
    const admin = appData.admins.find(a => a.username === username && a.password === password);
    if (!admin) {
        return { success: false, message: 'Usuario o contraseña incorrectos' };
    }

    return { success: true, admin };
}

// Cerrar sesión
function logout() {
    appState.currentUser = null;
    appState.isAdmin = false;
    appState.selectedServices = [];
    
    // Limpiar sessionStorage pero mantener localStorage
    sessionStorage.removeItem('affinityCurrentUser');
    
    showClientLogin();
}

// ============================================
// FUNCIONES DE INTERFAZ DE USUARIO
// ============================================

// Mostrar login de cliente
function showClientLogin() {
    clientLoginContainer.classList.remove('hidden');
    clientPanel.classList.add('hidden');
    adminPanel.classList.add('hidden');
    adminLoginModal.classList.add('hidden');
    
    // Resetear formularios
    clientLoginForm.reset();
    clientRegisterForm.reset();
    appState.selectedServices = [];
    updateSelectionSummary();
}

// Mostrar panel de cliente
function showClientPanel() {
    clientLoginContainer.classList.add('hidden');
    clientPanel.classList.remove('hidden');
    adminPanel.classList.add('hidden');
    adminLoginModal.classList.add('hidden');
    
    // Cargar servicios
    loadServicesCatalog();
    
    // Actualizar nombre del cliente
    if (appState.currentUser) {
        clientNameDisplay.textContent = appState.currentUser.name;
    }
}

// Mostrar login de administrador
function showAdminLogin() {
    adminLoginModal.classList.remove('hidden');
    adminLoginForm.reset();
}

// Mostrar panel de administrador
function showAdminPanel() {
    clientLoginContainer.classList.add('hidden');
    clientPanel.classList.add('hidden');
    adminPanel.classList.remove('hidden');
    adminLoginModal.classList.add('hidden');
    
    // Cargar datos en el panel de administrador
    loadAdminClients();
    loadAdminReceipts();
    loadAdminSections();
    loadAdminDivisions();
    loadAdminServices();
}

// Configurar logos clickeables
function setupLogoListeners() {
    const logos = document.querySelectorAll('.clickable-logo');
    
    logos.forEach(logo => {
        logo.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            showAdminLogin();
        });
    });
}

// Cambiar entre pestañas de login/registro
function setupTabSwitching() {
    loginTabBtn.addEventListener('click', () => {
        loginTabBtn.classList.add('active');
        registerTabBtn.classList.remove('active');
        clientLoginForm.classList.add('active');
        clientRegisterForm.classList.remove('active');
    });

    registerTabBtn.addEventListener('click', () => {
        registerTabBtn.classList.add('active');
        loginTabBtn.classList.remove('active');
        clientRegisterForm.classList.add('active');
        clientLoginForm.classList.remove('active');
    });
}

// Alternar visibilidad de contraseña
function setupPasswordToggles() {
    const toggleLoginPassword = document.getElementById('toggle-login-password');
    const toggleRegisterPassword = document.getElementById('toggle-register-password');
    const toggleConfirmPassword = document.getElementById('toggle-confirm-password');
    const toggleAdminPassword = document.getElementById('toggle-admin-password');

    function togglePasswordVisibility(inputId, icon) {
        const input = document.getElementById(inputId);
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

    if (toggleLoginPassword) {
        toggleLoginPassword.addEventListener('click', () => {
            togglePasswordVisibility('login-password', toggleLoginPassword);
        });
    }

    if (toggleRegisterPassword) {
        toggleRegisterPassword.addEventListener('click', () => {
            togglePasswordVisibility('register-password', toggleRegisterPassword);
        });
    }

    if (toggleConfirmPassword) {
        toggleConfirmPassword.addEventListener('click', () => {
            togglePasswordVisibility('confirm-password', toggleConfirmPassword);
        });
    }

    if (toggleAdminPassword) {
        toggleAdminPassword.addEventListener('click', () => {
            togglePasswordVisibility('admin-password', toggleAdminPassword);
        });
    }
}

// ============================================
// FUNCIONES DEL CATÁLOGO DE SERVICIOS
// ============================================

// Cargar catálogo de servicios
function loadServicesCatalog() {
    servicesCatalog.innerHTML = '';
    
    // Agrupar servicios por sección
    const sections = [...appData.sections].sort((a, b) => a.order - b.order);
    
    sections.forEach(section => {
        // Obtener divisiones de esta sección
        const sectionDivisions = appData.divisions
            .filter(division => division.sectionId === section.id)
            .sort((a, b) => a.order - b.order);
        
        if (sectionDivisions.length === 0) return;
        
        // Crear elemento de sección
        const sectionElement = document.createElement('div');
        sectionElement.className = 'service-section';
        sectionElement.dataset.sectionId = section.id;
        
        // Crear encabezado de sección
        const sectionHeader = document.createElement('div');
        sectionHeader.className = 'section-header';
        sectionHeader.innerHTML = `
            <h3><i class="${section.icon}"></i> ${section.name}</h3>
            <span class="section-description">${section.description}</span>
        `;
        
        sectionElement.appendChild(sectionHeader);
        
        // Crear contenedor de divisiones
        const divisionsContainer = document.createElement('div');
        divisionsContainer.className = 'categories-container';
        
        // Crear elementos para cada división
        sectionDivisions.forEach(division => {
            // Filtrar servicios por división
            const divisionServices = appData.services
                .filter(service => service.divisionId === division.id)
                .sort((a, b) => a.order - b.order);
            
            if (divisionServices.length === 0) return;
            
            // Agrupar servicios por tipo
            const servicesByType = {
                individual: [],
                packages: []
            };
            
            divisionServices.forEach(service => {
                if (service.type === 'package') {
                    servicesByType.packages.push(service);
                } else {
                    servicesByType.individual.push(service);
                }
            });
            
            // Crear elemento de división
            const divisionElement = document.createElement('div');
            divisionElement.className = 'category';
            
            // Encabezado de división
            const divisionHeader = document.createElement('div');
            divisionHeader.className = 'category-header';
            divisionHeader.innerHTML = `<h4>${division.name}</h4>`;
            divisionElement.appendChild(divisionHeader);
            
            // Servicios individuales
            if (servicesByType.individual.length > 0) {
                const servicesList = document.createElement('div');
                servicesList.className = 'services-list';
                
                servicesByType.individual.forEach(service => {
                    const serviceElement = createServiceElement(service, section, division);
                    servicesList.appendChild(serviceElement);
                });
                
                divisionElement.appendChild(servicesList);
            }
            
            // Paquetes
            if (servicesByType.packages.length > 0) {
                const packagesContainer = document.createElement('div');
                packagesContainer.className = 'packages-container';
                
                const packagesTitle = document.createElement('div');
                packagesTitle.className = 'packages-title';
                packagesTitle.innerHTML = `<i class="fas fa-box"></i> Paquetes`;
                packagesContainer.appendChild(packagesTitle);
                
                const packagesList = document.createElement('div');
                packagesList.className = 'packages-list';
                
                servicesByType.packages.forEach(service => {
                    const packageElement = createPackageElement(service, section, division);
                    packagesList.appendChild(packageElement);
                });
                
                packagesContainer.appendChild(packagesList);
                divisionElement.appendChild(packagesContainer);
            }
            
            divisionsContainer.appendChild(divisionElement);
        });
        
        sectionElement.appendChild(divisionsContainer);
        servicesCatalog.appendChild(sectionElement);
    });
}

// Crear elemento de servicio individual
function createServiceElement(service, section, division) {
    const isSelected = appState.selectedServices.some(s => s.id === service.id);
    const quantityInfo = appState.selectedServices.find(s => s.id === service.id);
    
    const serviceElement = document.createElement('div');
    serviceElement.className = 'service-item';
    serviceElement.innerHTML = `
        <div class="service-info">
            <div class="service-name">${service.name}${service.hasQuantity && quantityInfo ? `<span class="quantity-indicator">${quantityInfo.quantity} ${service.quantityLabel || 'unidades'}</span>` : ''}</div>
            <div class="service-description">${service.description}</div>
        </div>
        <div class="service-price">$${service.price.toLocaleString()}</div>
        <button class="add-service-btn ${isSelected ? 'added' : ''}" data-service-id="${service.id}">
            ${isSelected ? '<i class="fas fa-check"></i>' : '+'}
        </button>
    `;
    
    // Agregar evento al botón
    const addBtn = serviceElement.querySelector('.add-service-btn');
    addBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (service.hasQuantity) {
            showQuantityModal(service, section, division);
        } else {
            toggleServiceSelection(service, section, division, 1);
        }
    });
    
    return serviceElement;
}

// Crear elemento de paquete
function createPackageElement(service, section, division) {
    const isSelected = appState.selectedServices.some(s => s.id === service.id);
    
    const packageElement = document.createElement('div');
    packageElement.className = 'package-item';
    packageElement.innerHTML = `
        <div class="package-header">
            <div class="package-name">${service.name}</div>
            <div class="package-price">$${service.price.toLocaleString()}</div>
        </div>
        <div class="package-description">${service.description}</div>
        <button class="add-package-btn ${isSelected ? 'added' : ''}" data-service-id="${service.id}">
            ${isSelected ? '<i class="fas fa-check"></i> Seleccionado' : '<i class="fas fa-plus"></i> Agregar paquete'}
        </button>
    `;
    
    // Agregar evento al botón
    const addBtn = packageElement.querySelector('.add-package-btn');
    addBtn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleServiceSelection(service, section, division, 1);
    });
    
    return packageElement;
}

// Mostrar modal de cantidad
function showQuantityModal(service, section, division) {
    appState.quantityService = service;
    appState.quantityQuantity = 1;
    
    quantityServiceName.textContent = service.name;
    quantityServiceDescription.textContent = service.description;
    quantityUnitPrice.textContent = `$${service.price.toLocaleString()}`;
    quantityInput.value = '1';
    updateQuantityTotal();
    
    quantityModal.classList.remove('hidden');
}

// Actualizar total del modal de cantidad
function updateQuantityTotal() {
    if (!appState.quantityService) return;
    
    const total = appState.quantityService.price * appState.quantityQuantity;
    quantityTotalPrice.textContent = `$${total.toLocaleString()}`;
}

// Confirmar cantidad seleccionada
function confirmQuantity() {
    if (!appState.quantityService) return;
    
    const service = appState.quantityService;
    const section = appData.sections.find(s => s.id === service.sectionId);
    const division = appData.divisions.find(d => d.id === service.divisionId);
    
    toggleServiceSelection(service, section, division, appState.quantityQuantity);
    quantityModal.classList.add('hidden');
}

// Alternar selección de servicio
function toggleServiceSelection(service, section, division, quantity = 1) {
    const index = appState.selectedServices.findIndex(s => s.id === service.id);
    
    if (index === -1) {
        // Agregar servicio con información de sección y división
        const sectionObj = appData.sections.find(s => s.id === service.sectionId);
        const divisionObj = appData.divisions.find(d => d.id === service.divisionId);
        
        appState.selectedServices.push({
            ...service,
            quantity: quantity,
            totalPrice: service.price * quantity,
            sectionName: sectionObj ? sectionObj.name : 'Sin sección',
            divisionName: divisionObj ? divisionObj.name : 'Sin división'
        });
    } else {
        // Eliminar servicio
        appState.selectedServices.splice(index, 1);
    }
    
    // Actualizar UI
    updateSelectionSummary();
    loadServicesCatalog(); // Recargar catálogo para actualizar botones
}

// Actualizar resumen de selección
function updateSelectionSummary() {
    selectedServicesList.innerHTML = '';
    
    if (appState.selectedServices.length === 0) {
        selectedServicesList.innerHTML = '<p class="empty-message">No has seleccionado servicios aún.</p>';
        totalAmountDisplay.textContent = '$0';
        return;
    }
    
    // Calcular total
    let total = 0;
    
    // Mostrar servicios seleccionados
    appState.selectedServices.forEach(service => {
        const serviceTotal = service.hasQuantity ? service.totalPrice : service.price;
        total += serviceTotal;
        
        const quantityDisplay = service.hasQuantity ? `<span class="selected-service-quantity">${service.quantity} ${service.quantityLabel || 'unidades'}</span>` : '';
        
        const serviceElement = document.createElement('div');
        serviceElement.className = 'selected-service';
        serviceElement.innerHTML = `
            <div class="selected-service-info">
                <div class="selected-service-name">${service.name}${quantityDisplay}</div>
                <div class="selected-service-section">${service.sectionName} - ${service.divisionName}</div>
            </div>
            <div class="selected-service-price">$${serviceTotal.toLocaleString()}</div>
            <button class="remove-service-btn" data-service-id="${service.id}">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // Agregar evento al botón de eliminar
        const removeBtn = serviceElement.querySelector('.remove-service-btn');
        removeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const index = appState.selectedServices.findIndex(s => s.id === service.id);
            if (index !== -1) {
                appState.selectedServices.splice(index, 1);
                updateSelectionSummary();
                loadServicesCatalog(); // Recargar catálogo para actualizar botones
            }
        });
        
        selectedServicesList.appendChild(serviceElement);
    });
    
    // Actualizar total
    totalAmountDisplay.textContent = `$${total.toLocaleString()}`;
}

// Limpiar selección
function clearSelection() {
    appState.selectedServices = [];
    updateSelectionSummary();
    loadServicesCatalog();
}

// ============================================
// FUNCIONES DE RECIBOS
// ============================================

// Generar recibo
function generateReceipt() {
    if (appState.selectedServices.length === 0) {
        alert('Por favor, selecciona al menos un servicio para generar un recibo.');
        return;
    }
    
    if (!appState.currentUser) {
        alert('Debes iniciar sesión para generar un recibo.');
        return;
    }
    
    // Generar folio consecutivo
    const lastReceipt = appData.receipts[appData.receipts.length - 1];
    const lastFolio = lastReceipt ? parseInt(lastReceipt.folio) : 0;
    const newFolio = (lastFolio + 1).toString().padStart(3, '0');
    
    // Calcular total
    const total = appState.selectedServices.reduce((sum, service) => {
        return sum + (service.hasQuantity ? service.totalPrice : service.price);
    }, 0);
    
    // Crear recibo con información completa
    const receipt = {
        folio: newFolio,
        clientId: appState.currentUser.id,
        clientName: appState.currentUser.name,
        date: new Date().toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }),
        services: appState.selectedServices.map(service => ({
            ...service,
            finalPrice: service.hasQuantity ? service.totalPrice : service.price,
            sectionName: service.sectionName || 'Sin sección',
            divisionName: service.divisionName || 'Sin división'
        })),
        total: total,
        status: 'pendiente'
    };
    
    // Guardar recibo
    appData.receipts.push(receipt);
    saveData();
    
    // Actualizar cliente
    const clientIndex = appData.clients.findIndex(c => c.id === appState.currentUser.id);
    if (clientIndex !== -1) {
        if (!appData.clients[clientIndex].receipts) {
            appData.clients[clientIndex].receipts = [];
        }
        appData.clients[clientIndex].receipts.push(receipt.folio);
    }
    
    // Mostrar recibo
    appState.currentReceipt = receipt;
    showReceiptModal();
}

// Mostrar modal de recibo
function showReceiptModal() {
    if (!appState.currentReceipt) return;
    
    const receipt = appState.currentReceipt;
    
    // Crear vista previa del recibo
    const receiptPreview = document.getElementById('receipt-preview');
    receiptPreview.innerHTML = `
        <div class="receipt-header">
            <img src="Recurso 5.png" alt="Affinity Logo" class="receipt-logo clickable-logo">
            <h2 class="receipt-title">Affinity - Estudio Creativo</h2>
            <p class="receipt-subtitle">Recibo de Servicios Profesionales</p>
        </div>
        
        <div class="receipt-details">
            <div class="receipt-detail">
                <span class="receipt-detail-label">Folio:</span>
                <span class="receipt-detail-value">${receipt.folio}</span>
            </div>
            <div class="receipt-detail">
                <span class="receipt-detail-label">Fecha:</span>
                <span class="receipt-detail-value">${receipt.date}</span>
            </div>
            <div class="receipt-detail">
                <span class="receipt-detail-label">Cliente:</span>
                <span class="receipt-detail-value">${receipt.clientName}</span>
            </div>
            <div class="receipt-detail">
                <span class="receipt-detail-label">Estado:</span>
                <span class="receipt-detail-value">${receipt.status}</span>
            </div>
        </div>
        
        <div class="receipt-services">
            <h4>Servicios Contratados</h4>
            <div class="receipt-services-list">
                ${receipt.services.map(service => `
                    <div class="receipt-service-item">
                        <div class="receipt-service-info">
                            <span class="receipt-service-name">${service.name}
                                ${service.hasQuantity ? `<span class="receipt-service-quantity">${service.quantity} ${service.quantityLabel || 'unidades'}</span>` : ''}
                            </span>
                            <small class="receipt-service-category">${service.sectionName} - ${service.divisionName}</small>
                        </div>
                        <span class="receipt-service-price">$${service.finalPrice.toLocaleString()}</span>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="receipt-total">
            <span class="receipt-total-label">Total a Pagar:</span>
            <span class="receipt-total-amount">$${receipt.total.toLocaleString()}</span>
        </div>
        
        <div class="receipt-footer">
            <p><small>Este recibo es generado automáticamente por el sistema de Affinity Estudio Creativo.</small></p>
            <p><small>Para cualquier aclaración, contactar a: info@affinity.com</small></p>
        </div>
    `;
    
    // Agregar evento al logo del recibo
    const receiptLogo = receiptPreview.querySelector('.receipt-logo');
    if (receiptLogo) {
        receiptLogo.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            showAdminLogin();
        });
    }
    
    // Mostrar modal
    receiptModal.classList.remove('hidden');
}

// ============================================
// FUNCIÓN DE WHATSAPP - VERSIÓN SEGURA
// ============================================

// Enviar recibo por WhatsApp (versión segura y funcional)
function sendReceiptViaWhatsApp() {
    if (!appState.currentReceipt) {
        alert('No hay recibo para enviar.');
        return;
    }
    
    const receipt = appState.currentReceipt;
    
    // Crear mensaje optimizado
    let message = `*SOLICITUD DE SERVICIOS - Affinity Estudio Creativo*%0A%0A`;
    message += `*Cliente:* ${receipt.clientName}%0A`;
    message += `*Folio:* ${receipt.folio}%0A`;
    message += `*Fecha:* ${receipt.date}%0A%0A`;
    message += `*Servicios solicitados:*%0A`;
    
    // Agregar servicios (máximo 10 para no hacer el mensaje muy largo)
    receipt.services.slice(0, 10).forEach((service, index) => {
        message += `${index + 1}. ${service.name}`;
        if (service.hasQuantity) {
            message += ` (${service.quantity} ${service.quantityLabel || 'unidades'})`;
        }
        message += ` - $${service.finalPrice.toLocaleString()}%0A`;
    });
    
    if (receipt.services.length > 10) {
        message += `... y ${receipt.services.length - 10} servicios más%0A`;
    }
    
    message += `%0A*Total:* $${receipt.total.toLocaleString()}%0A%0A`;
    message += `¡Hola! Soy ${receipt.clientName} y solicito estos servicios. Por favor confírmame disponibilidad y detalles de pago.`;
    
    // Crear URL de WhatsApp
    const whatsappUrl = `https://wa.me/?text=${message}`;
    
    // Método 1: Intentar con window.open
    try {
        const newWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        
        // Si window.open falla (bloqueado por el navegador)
        if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
            // Método 2: Crear un enlace y simular clic
            const link = document.createElement('a');
            link.href = whatsappUrl;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            
            // Limpiar después de un momento
            setTimeout(() => {
                if (link.parentNode) {
                    document.body.removeChild(link);
                }
            }, 100);
            
            // Si aún no funciona, mostrar mensaje alternativo
            setTimeout(() => {
                if (!document.hasFocus()) {
                    alert('WhatsApp no se pudo abrir automáticamente. Por favor, copia el mensaje manualmente o haz clic derecho en el botón y selecciona "Abrir en una nueva pestaña".');
                }
            }, 500);
        }
    } catch (error) {
        console.error('Error al abrir WhatsApp:', error);
        
        // Método 3: Usar location.href como último recurso
        try {
            window.location.href = whatsappUrl;
        } catch (e) {
            // Método 4: Mostrar URL para copiar manualmente
            alert(`No se pudo abrir WhatsApp automáticamente. Por favor, copia este enlace y ábrelo manualmente:\n\n${whatsappUrl}`);
        }
    }
}

// ============================================
// FUNCIONES DEL PANEL DE ADMINISTRADOR
// ============================================

// Cargar clientes en el panel de administrador
function loadAdminClients() {
    const clientsTableBody = document.getElementById('clients-table-body');
    clientsTableBody.innerHTML = '';
    
    appData.clients.forEach(client => {
        const clientReceipts = appData.receipts.filter(r => r.clientId === client.id);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${client.id}</td>
            <td>${client.name}</td>
            <td>${client.email}</td>
            <td>${client.registrationDate}</td>
            <td>${clientReceipts.length}</td>
            <td class="table-actions">
                <button class="table-action-btn edit" data-client-id="${client.id}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="table-action-btn delete" data-client-id="${client.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        
        clientsTableBody.appendChild(row);
    });
    
    // Agregar eventos a los botones
    document.querySelectorAll('.table-action-btn.edit[data-client-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            const clientId = parseInt(btn.dataset.clientId);
            editClient(clientId);
        });
    });
    
    document.querySelectorAll('.table-action-btn.delete[data-client-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            const clientId = parseInt(btn.dataset.clientId);
            deleteClient(clientId);
        });
    });
}

// Cargar recibos en el panel de administrador
function loadAdminReceipts() {
    const receiptsTableBody = document.getElementById('receipts-table-body');
    receiptsTableBody.innerHTML = '';
    
    appData.receipts.forEach(receipt => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${receipt.folio}</td>
            <td>${receipt.clientName}</td>
            <td>${receipt.date}</td>
            <td>${receipt.services.length} servicios</td>
            <td>$${receipt.total.toLocaleString()}</td>
            <td class="table-actions">
                <button class="table-action-btn edit" data-receipt-folio="${receipt.folio}">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="table-action-btn delete" data-receipt-folio="${receipt.folio}">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        
        receiptsTableBody.appendChild(row);
    });
    
    // Agregar eventos a los botones
    document.querySelectorAll('.table-action-btn.edit[data-receipt-folio]').forEach(btn => {
        btn.addEventListener('click', () => {
            const folio = btn.dataset.receiptFolio;
            viewReceipt(folio);
        });
    });
    
    document.querySelectorAll('.table-action-btn.delete[data-receipt-folio]').forEach(btn => {
        btn.addEventListener('click', () => {
            const folio = btn.dataset.receiptFolio;
            deleteReceipt(folio);
        });
    });
}

// Cargar secciones en el panel de administrador
function loadAdminSections() {
    const sectionsList = document.getElementById('sections-list');
    sectionsList.innerHTML = '';
    
    const sortedSections = [...appData.sections].sort((a, b) => a.order - b.order);
    
    sortedSections.forEach(section => {
        const sectionElement = document.createElement('div');
        sectionElement.className = 'editable-item';
        sectionElement.innerHTML = `
            <div class="editable-item-header">
                <div class="editable-item-icon">
                    <i class="${section.icon}"></i>
                </div>
                <div class="editable-item-info">
                    <h4>${section.name}</h4>
                    <p>${section.description} | Orden: ${section.order} | ID: ${section.id}</p>
                </div>
            </div>
            <div class="editable-item-actions">
                <button class="btn-primary edit-section" data-section-id="${section.id}">
                    <i class="fas fa-edit"></i> Editar
                </button>
            </div>
        `;
        
        sectionsList.appendChild(sectionElement);
    });
    
    // Agregar eventos a los botones de edición
    document.querySelectorAll('.edit-section').forEach(btn => {
        btn.addEventListener('click', () => {
            const sectionId = parseInt(btn.dataset.sectionId);
            editSection(sectionId);
        });
    });
}

// Cargar divisiones en el panel de administrador
function loadAdminDivisions() {
    const divisionsList = document.getElementById('divisions-list');
    divisionsList.innerHTML = '';
    
    const sortedDivisions = [...appData.divisions].sort((a, b) => a.order - b.order);
    
    sortedDivisions.forEach(division => {
        const section = appData.sections.find(s => s.id === division.sectionId);
        const sectionName = section ? section.name : 'Sin sección';
        
        const divisionElement = document.createElement('div');
        divisionElement.className = 'editable-item';
        divisionElement.innerHTML = `
            <div class="editable-item-header">
                <div class="editable-item-icon">
                    <i class="fas fa-layer-group"></i>
                </div>
                <div class="editable-item-info">
                    <h4>${division.name}</h4>
                    <p>${sectionName} | ${division.description} | Orden: ${division.order} | ID: ${division.id}</p>
                </div>
            </div>
            <div class="editable-item-actions">
                <button class="btn-primary edit-division" data-division-id="${division.id}">
                    <i class="fas fa-edit"></i> Editar
                </button>
            </div>
        `;
        
        divisionsList.appendChild(divisionElement);
    });
    
    // Agregar eventos a los botones de edición
    document.querySelectorAll('.edit-division').forEach(btn => {
        btn.addEventListener('click', () => {
            const divisionId = parseInt(btn.dataset.divisionId);
            editDivision(divisionId);
        });
    });
}

// Cargar servicios en el panel de administrador
function loadAdminServices() {
    const servicesList = document.getElementById('services-list');
    servicesList.innerHTML = '';
    
    const sortedServices = [...appData.services].sort((a, b) => a.order - b.order);
    
    sortedServices.forEach(service => {
        const section = appData.sections.find(s => s.id === service.sectionId);
        const division = appData.divisions.find(d => d.id === service.divisionId);
        const sectionName = section ? section.name : 'Sin sección';
        const divisionName = division ? division.name : 'Sin división';
        
        const serviceElement = document.createElement('div');
        serviceElement.className = 'editable-item';
        serviceElement.innerHTML = `
            <div class="editable-item-header">
                <div class="editable-item-icon">
                    <i class="fas ${service.type === 'package' ? 'fa-box' : 'fa-star'}"></i>
                </div>
                <div class="editable-item-info">
                    <h4>${service.name}</h4>
                    <p>${sectionName} | ${divisionName} | $${service.price} | Orden: ${service.order}</p>
                    <p><small>${service.description}</small></p>
                    ${service.hasQuantity ? `<p><small><i class="fas fa-calculator"></i> Servicio por cantidad: ${service.quantityLabel || 'unidades'}</small></p>` : ''}
                </div>
            </div>
            <div class="editable-item-actions">
                <button class="btn-primary edit-service" data-service-id="${service.id}">
                    <i class="fas fa-edit"></i> Editar
                </button>
            </div>
        `;
        
        servicesList.appendChild(serviceElement);
    });
    
    // Agregar eventos a los botones de edición
    document.querySelectorAll('.edit-service').forEach(btn => {
        btn.addEventListener('click', () => {
            const serviceId = parseInt(btn.dataset.serviceId);
            editService(serviceId);
        });
    });
}

// Cambiar entre pestañas del panel de administrador
function setupAdminTabs() {
    const adminTabBtns = document.querySelectorAll('.admin-tab-btn');
    const adminTabPanes = document.querySelectorAll('.admin-tab-pane');
    
    adminTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            
            // Actualizar botones activos
            adminTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Mostrar pestaña correspondiente
            adminTabPanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === `${tabId}-tab`) {
                    pane.classList.add('active');
                }
            });
        });
    });
}

// Editar cliente
function editClient(clientId) {
    const client = appData.clients.find(c => c.id === clientId);
    if (!client) return;
    
    appState.editingItem = client;
    appState.editingType = 'client';
    
    showEditModal('Cliente', [
        { name: 'name', label: 'Nombre', type: 'text', value: client.name },
        { name: 'email', label: 'Correo Electrónico', type: 'email', value: client.email },
        { name: 'password', label: 'Contraseña', type: 'password', value: client.password }
    ]);
}

// Editar sección
function editSection(sectionId) {
    const section = appData.sections.find(s => s.id === sectionId);
    if (!section) return;
    
    appState.editingItem = section;
    appState.editingType = 'section';
    
    showEditModal('Sección', [
        { name: 'name', label: 'Nombre', type: 'text', value: section.name },
        { name: 'icon', label: 'Icono (clase FontAwesome)', type: 'text', value: section.icon },
        { name: 'description', label: 'Descripción', type: 'text', value: section.description },
        { name: 'order', label: 'Orden', type: 'number', value: section.order }
    ]);
}

// Editar división
function editDivision(divisionId) {
    const division = appData.divisions.find(d => d.id === divisionId);
    if (!division) return;
    
    appState.editingItem = division;
    appState.editingType = 'division';
    
    // Obtener opciones de secciones
    const sectionOptions = appData.sections.map(s => 
        `<option value="${s.id}" ${s.id === division.sectionId ? 'selected' : ''}>${s.name}</option>`
    ).join('');
    
    showEditModal('División', [
        { name: 'name', label: 'Nombre', type: 'text', value: division.name },
        { name: 'description', label: 'Descripción', type: 'text', value: division.description },
        { name: 'sectionId', label: 'Sección', type: 'select', value: division.sectionId, options: sectionOptions },
        { name: 'order', label: 'Orden', type: 'number', value: division.order }
    ]);
}

// Editar servicio
function editService(serviceId) {
    const service = appData.services.find(s => s.id === serviceId);
    if (!service) return;
    
    appState.editingItem = service;
    appState.editingType = 'service';
    
    // Obtener opciones de secciones
    const sectionOptions = appData.sections.map(s => 
        `<option value="${s.id}" ${s.id === service.sectionId ? 'selected' : ''}>${s.name}</option>`
    ).join('');
    
    // Obtener opciones de divisiones (solo de la sección seleccionada)
    const divisionOptions = appData.divisions
        .filter(d => d.sectionId === service.sectionId)
        .map(d => `<option value="${d.id}" ${d.id === service.divisionId ? 'selected' : ''}>${d.name}</option>`)
        .join('');
    
    showEditModal('Servicio', [
        { name: 'name', label: 'Nombre', type: 'text', value: service.name },
        { name: 'description', label: 'Descripción', type: 'textarea', value: service.description },
        { name: 'price', label: 'Precio unitario ($)', type: 'number', value: service.price },
        { name: 'sectionId', label: 'Sección', type: 'select', value: service.sectionId, options: sectionOptions },
        { name: 'divisionId', label: 'División', type: 'select', value: service.divisionId, options: divisionOptions },
        { name: 'type', label: 'Tipo', type: 'select', value: service.type, options: '<option value="individual">Individual</option><option value="package">Paquete</option>' },
        { name: 'hasQuantity', label: '¿Permitir cantidad?', type: 'checkbox', value: service.hasQuantity || false },
        { name: 'quantityLabel', label: 'Etiqueta para cantidad (ej: "posts")', type: 'text', value: service.quantityLabel || '' },
        { name: 'order', label: 'Orden', type: 'number', value: service.order }
    ]);
}

// Ver recibo
function viewReceipt(folio) {
    const receipt = appData.receipts.find(r => r.folio === folio);
    if (!receipt) return;
    
    appState.currentReceipt = receipt;
    showReceiptModal();
}

// Eliminar cliente
function deleteClient(clientId) {
    if (!confirm('¿Estás seguro de que deseas eliminar este cliente?')) return;
    
    const index = appData.clients.findIndex(c => c.id === clientId);
    if (index !== -1) {
        appData.clients.splice(index, 1);
        saveData();
        loadAdminClients();
    }
}

// Eliminar recibo
function deleteReceipt(folio) {
    if (!confirm('¿Estás seguro de que deseas eliminar este recibo?')) return;
    
    const index = appData.receipts.findIndex(r => r.folio === folio);
    if (index !== -1) {
        appData.receipts.splice(index, 1);
        saveData();
        loadAdminReceipts();
    }
}

// Mostrar modal de edición
function showEditModal(title, fields) {
    const editModalTitle = document.getElementById('edit-modal-title');
    const editForm = document.getElementById('edit-form');
    
    editModalTitle.textContent = `Editar ${title}`;
    editForm.innerHTML = '';
    
    // Crear campos del formulario
    fields.forEach(field => {
        const formGroup = document.createElement('div');
        formGroup.className = 'form-group';
        
        let inputHtml = '';
        
        if (field.type === 'select') {
            inputHtml = `
                <label for="edit-${field.name}">${field.label}</label>
                <select id="edit-${field.name}" name="${field.name}" required>
                    ${field.options || ''}
                </select>
            `;
        } else if (field.type === 'checkbox') {
            const isChecked = field.value ? 'checked' : '';
            inputHtml = `
                <div class="checkbox-container">
                    <input type="checkbox" id="edit-${field.name}" name="${field.name}" ${isChecked}>
                    <label for="edit-${field.name}">${field.label}</label>
                </div>
            `;
        } else if (field.type === 'textarea') {
            inputHtml = `
                <label for="edit-${field.name}">${field.label}</label>
                <textarea id="edit-${field.name}" name="${field.name}" rows="3" required>${field.value}</textarea>
            `;
        } else {
            inputHtml = `
                <label for="edit-${field.name}">${field.label}</label>
                <input type="${field.type}" id="edit-${field.name}" name="${field.name}" value="${field.value}" required>
            `;
        }
        
        formGroup.innerHTML = inputHtml;
        editForm.appendChild(formGroup);
    });
    
    // Mostrar botón de eliminar si no es un elemento nuevo
    if (appState.editingItem.id) {
        deleteItemBtn.classList.remove('hidden');
    } else {
        deleteItemBtn.classList.add('hidden');
    }
    
    // Mostrar modal
    editModal.classList.remove('hidden');
}

// Guardar cambios en la edición
async function saveEdit() {
    if (!appState.editingItem || !appState.editingType) return;
    
    const form = document.getElementById('edit-form');
    const formData = new FormData(form);
    const updatedItem = { ...appState.editingItem };
    
    // Actualizar valores
    for (const [key, value] of formData.entries()) {
        if (key === 'price' || key === 'order' || key === 'sectionId' || key === 'divisionId') {
            updatedItem[key] = parseInt(value) || 0;
        } else if (key === 'hasQuantity') {
            updatedItem[key] = value === 'on';
        } else {
            updatedItem[key] = value;
        }
    }
    
    // Si tiene cantidad pero no tiene etiqueta, usar "unidades" por defecto
    if (updatedItem.hasQuantity && !updatedItem.quantityLabel) {
        updatedItem.quantityLabel = 'unidades';
    }
    
    // Guardar en los datos de la aplicación
    let dataArray;
    switch (appState.editingType) {
        case 'client':
            dataArray = appData.clients;
            break;
        case 'section':
            dataArray = appData.sections;
            break;
        case 'division':
            dataArray = appData.divisions;
            break;
        case 'service':
            dataArray = appData.services;
            break;
        default:
            return;
    }
    
    const index = dataArray.findIndex(item => item.id === updatedItem.id);
    if (index !== -1) {
        dataArray[index] = updatedItem;
    } else {
        // Es un nuevo elemento
        updatedItem.id = Date.now();
        dataArray.push(updatedItem);
    }
    
    // Guardar datos y actualizar UI
    await saveData();
    
    // Actualizar la vista correspondiente
    switch (appState.editingType) {
        case 'client':
            loadAdminClients();
            break;
        case 'section':
            loadAdminSections();
            loadServicesCatalog(); // Actualizar catálogo de servicios
            break;
        case 'division':
            loadAdminDivisions();
            loadServicesCatalog(); // Actualizar catálogo de servicios
            break;
        case 'service':
            loadAdminServices();
            loadServicesCatalog(); // Actualizar catálogo de servicios
            break;
    }
    
    // Cerrar modal
    editModal.classList.add('hidden');
    appState.editingItem = null;
    appState.editingType = null;
}

// Eliminar elemento
async function deleteItem() {
    if (!appState.editingItem || !appState.editingType) return;
    
    if (!confirm('¿Estás seguro de que deseas eliminar este elemento?')) return;
    
    let dataArray;
    switch (appState.editingType) {
        case 'client':
            dataArray = appData.clients;
            break;
        case 'section':
            dataArray = appData.sections;
            // Verificar si hay divisiones o servicios que dependen de esta sección
            const sectionDivisions = appData.divisions.filter(d => d.sectionId === appState.editingItem.id);
            const sectionServices = appData.services.filter(s => s.sectionId === appState.editingItem.id);
            
            if (sectionDivisions.length > 0 || sectionServices.length > 0) {
                alert('No se puede eliminar esta sección porque tiene divisiones o servicios asociados. Elimina primero las divisiones y servicios.');
                return;
            }
            break;
        case 'division':
            dataArray = appData.divisions;
            // Verificar si hay servicios que dependen de esta división
            const divisionServices = appData.services.filter(s => s.divisionId === appState.editingItem.id);
            
            if (divisionServices.length > 0) {
                alert('No se puede eliminar esta división porque tiene servicios asociados. Elimina primero los servicios.');
                return;
            }
            break;
        case 'service':
            dataArray = appData.services;
            break;
        default:
            return;
    }
    
    const index = dataArray.findIndex(item => item.id === appState.editingItem.id);
    if (index !== -1) {
        dataArray.splice(index, 1);
        await saveData();
        
        // Actualizar la vista correspondiente
        switch (appState.editingType) {
            case 'client':
                loadAdminClients();
                break;
            case 'section':
                loadAdminSections();
                loadServicesCatalog();
                break;
            case 'division':
                loadAdminDivisions();
                loadServicesCatalog();
                break;
            case 'service':
                loadAdminServices();
                loadServicesCatalog();
                break;
        }
    }
    
    // Cerrar modal
    editModal.classList.add('hidden');
    appState.editingItem = null;
    appState.editingType = null;
}

// ============================================
// INICIALIZACIÓN DE LA APLICACIÓN
// ============================================

// Inicializar aplicación
async function initApp() {
    // Cargar datos
    await loadData();
    
    // Configurar eventos
    setupEventListeners();
    setupLogoListeners();
    
    // Configurar pestañas
    setupTabSwitching();
    setupPasswordToggles();
    setupAdminTabs();
    
    // Verificar si hay un usuario logueado en sessionStorage
    const savedUser = sessionStorage.getItem('affinityCurrentUser');
    if (savedUser) {
        try {
            const user = JSON.parse(savedUser);
            if (user.email) {
                // Verificar que el usuario aún exista en los datos
                const client = appData.clients.find(c => c.email === user.email);
                if (client && client.password === user.password) {
                    appState.currentUser = client;
                    showClientPanel();
                }
            }
        } catch (error) {
            console.error('Error al cargar usuario guardado:', error);
        }
    }
    
    // También verificar si hay datos del admin
    const savedAdmin = sessionStorage.getItem('affinityAdmin');
    if (savedAdmin) {
        try {
            const admin = JSON.parse(savedAdmin);
            const validAdmin = appData.admins.find(a => a.username === admin.username && a.password === admin.password);
            if (validAdmin) {
                appState.isAdmin = true;
                appState.currentUser = { name: 'Administrador', isAdmin: true };
                showAdminPanel();
            }
        } catch (error) {
            console.error('Error al cargar admin:', error);
        }
    }
}

// Configurar event listeners
function setupEventListeners() {
    // Registro de cliente
    clientRegisterForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        
        // Validaciones
        if (password !== confirmPassword) {
            alert('Las contraseñas no coinciden.');
            return;
        }
        
        if (password.length < 6) {
            alert('La contraseña debe tener al menos 6 caracteres.');
            return;
        }
        
        // Registrar cliente
        const result = await registerClient(name, email, password);
        
        if (result.success) {
            appState.currentUser = result.client;
            // Guardar en sessionStorage (no en localStorage por seguridad)
            sessionStorage.setItem('affinityCurrentUser', JSON.stringify(result.client));
            showClientPanel();
            alert('¡Registro exitoso! Bienvenido a Affinity.');
        } else {
            alert(result.message);
        }
    });

    // Login de cliente
    clientLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        // Iniciar sesión
        const result = loginClient(email, password);
        
        if (result.success) {
            appState.currentUser = result.client;
            sessionStorage.setItem('affinityCurrentUser', JSON.stringify(result.client));
            showClientPanel();
        } else {
            alert(result.message);
        }
    });

    // Login de administrador
    adminLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = document.getElementById('admin-username').value;
        const password = document.getElementById('admin-password').value;
        
        // Iniciar sesión como administrador
        const result = loginAdmin(username, password);
        
        if (result.success) {
            appState.isAdmin = true;
            appState.currentUser = { name: 'Administrador', isAdmin: true };
            sessionStorage.setItem('affinityAdmin', JSON.stringify(result.admin));
            showAdminPanel();
            adminLoginModal.classList.add('hidden');
        } else {
            alert(result.message);
        }
    });

    // Cerrar modales
    closeAdminModalBtn.addEventListener('click', () => {
        adminLoginModal.classList.add('hidden');
    });
    
    closeReceiptModalBtn.addEventListener('click', () => {
        receiptModal.classList.add('hidden');
    });
    
    closeEditModalBtn.addEventListener('click', () => {
        editModal.classList.add('hidden');
        appState.editingItem = null;
        appState.editingType = null;
    });
    
    closeQuantityModalBtn.addEventListener('click', () => {
        quantityModal.classList.add('hidden');
        appState.quantityService = null;
    });
    
    cancelEditBtn.addEventListener('click', () => {
        editModal.classList.add('hidden');
        appState.editingItem = null;
        appState.editingType = null;
    });
    
    cancelQuantityBtn.addEventListener('click', () => {
        quantityModal.classList.add('hidden');
        appState.quantityService = null;
    });

    // Cerrar sesión
    clientLogoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('affinityCurrentUser');
        logout();
    });
    
    adminLogoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('affinityAdmin');
        logout();
    });

    // Volver al panel de cliente desde administrador
    backToClientBtn.addEventListener('click', () => {
        if (appState.currentUser && !appState.currentUser.isAdmin) {
            showClientPanel();
        } else {
            showClientLogin();
        }
    });

    // Generar recibo
    generateReceiptBtn.addEventListener('click', generateReceipt);
    
    // Enviar recibo por WhatsApp
    sendWhatsappBtn.addEventListener('click', sendReceiptViaWhatsApp);

    // Limpiar selección
    clearSelectionBtn.addEventListener('click', clearSelection);

    // Guardar cambios en edición
    saveEditBtn.addEventListener('click', saveEdit);
    
    // Eliminar elemento
    deleteItemBtn.addEventListener('click', deleteItem);

    // Agregar nueva sección
    addSectionBtn.addEventListener('click', () => {
        appState.editingItem = {};
        appState.editingType = 'section';
        
        showEditModal('Sección', [
            { name: 'name', label: 'Nombre', type: 'text', value: '' },
            { name: 'icon', label: 'Icono (clase FontAwesome)', type: 'text', value: 'fas fa-star' },
            { name: 'description', label: 'Descripción', type: 'text', value: '' },
            { name: 'order', label: 'Orden', type: 'number', value: appData.sections.length + 1 }
        ]);
    });

    // Agregar nueva división
    addDivisionBtn.addEventListener('click', () => {
        appState.editingItem = {};
        appState.editingType = 'division';
        
        // Obtener opciones de secciones
        const sectionOptions = appData.sections.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
        
        showEditModal('División', [
            { name: 'name', label: 'Nombre', type: 'text', value: '' },
            { name: 'description', label: 'Descripción', type: 'text', value: '' },
            { name: 'sectionId', label: 'Sección', type: 'select', value: '', options: sectionOptions },
            { name: 'order', label: 'Orden', type: 'number', value: appData.divisions.length + 1 }
        ]);
    });

    // Agregar nuevo servicio
    addServiceBtn.addEventListener('click', () => {
        appState.editingItem = {};
        appState.editingType = 'service';
        
        // Obtener opciones de secciones
        const sectionOptions = appData.sections.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
        
        showEditModal('Servicio', [
            { name: 'name', label: 'Nombre', type: 'text', value: '' },
            { name: 'description', label: 'Descripción', type: 'textarea', value: '' },
            { name: 'price', label: 'Precio unitario ($)', type: 'number', value: 0 },
            { name: 'sectionId', label: 'Sección', type: 'select', value: '', options: sectionOptions },
            { name: 'divisionId', label: 'División', type: 'select', value: '', options: '<option value="">Selecciona primero una sección</option>' },
            { name: 'type', label: 'Tipo', type: 'select', value: 'individual', options: '<option value="individual">Individual</option><option value="package">Paquete</option>' },
            { name: 'hasQuantity', label: '¿Permitir cantidad?', type: 'checkbox', value: false },
            { name: 'quantityLabel', label: 'Etiqueta para cantidad (ej: "posts")', type: 'text', value: '' },
            { name: 'order', label: 'Orden', type: 'number', value: appData.services.length + 1 }
        ]);
    });

    // Control de cantidad en el modal
    decreaseQuantityBtn.addEventListener('click', () => {
        if (appState.quantityQuantity > 1) {
            appState.quantityQuantity--;
            quantityInput.value = appState.quantityQuantity;
            updateQuantityTotal();
        }
    });
    
    increaseQuantityBtn.addEventListener('click', () => {
        appState.quantityQuantity++;
        quantityInput.value = appState.quantityQuantity;
        updateQuantityTotal();
    });
    
    quantityInput.addEventListener('input', () => {
        const value = parseInt(quantityInput.value) || 1;
        if (value < 1) {
            quantityInput.value = 1;
            appState.quantityQuantity = 1;
        } else {
            appState.quantityQuantity = value;
        }
        updateQuantityTotal();
    });
    
    quantityInput.addEventListener('change', () => {
        if (!quantityInput.value || parseInt(quantityInput.value) < 1) {
            quantityInput.value = 1;
            appState.quantityQuantity = 1;
            updateQuantityTotal();
        }
    });
    
    confirmQuantityBtn.addEventListener('click', confirmQuantity);

    // Cerrar modales haciendo clic fuera de ellos
    window.addEventListener('click', (e) => {
        if (e.target === adminLoginModal) {
            adminLoginModal.classList.add('hidden');
        }
        if (e.target === receiptModal) {
            receiptModal.classList.add('hidden');
        }
        if (e.target === editModal) {
            editModal.classList.add('hidden');
            appState.editingItem = null;
            appState.editingType = null;
        }
        if (e.target === quantityModal) {
            quantityModal.classList.add('hidden');
            appState.quantityService = null;
        }
    });

    // Actualizar opciones de divisiones cuando cambia la sección en el formulario de servicio
    document.addEventListener('change', (e) => {
        if (e.target.id === 'edit-sectionId' && appState.editingType === 'service') {
            const sectionId = parseInt(e.target.value);
            const divisionSelect = document.getElementById('edit-divisionId');
            
            // Filtrar divisiones por sección seleccionada
            const divisionOptions = appData.divisions
                .filter(d => d.sectionId === sectionId)
                .map(d => `<option value="${d.id}">${d.name}</option>`)
                .join('');
            
            divisionSelect.innerHTML = divisionOptions || '<option value="">No hay divisiones para esta sección</option>';
        }
    });
}

// ============================================
// INICIAR APLICACIÓN
// ============================================

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initApp);