// ===========================
// MENU DATA - El Warike del Colorado
// ===========================
const MENU_DATA = {
    categories: [
        { id: 'all', name: 'Todo', icon: '🍽️' },
        { id: 'frios', name: 'Fríos del Warike', icon: '🐟', desc: 'Ceviches y platos fríos de la casa' },
        { id: 'calientes', name: 'Calientes', icon: '🔥', desc: 'Arroces y platos calientes' },
        { id: 'pescado-frito', name: 'Pescado Frito', icon: '🐠', desc: 'Pescados fritos del día' },
        { id: 'chicharrones', name: 'Chicharrones y Jaleas', icon: '🍤', desc: 'Frituras crocantes del mar' },
        { id: 'duos', name: 'Dúos', icon: '🥢', desc: 'Combinaciones para compartir' },
        { id: 'entradas', name: 'Entradas', icon: '🥔', desc: 'Causas y entradas' },
        { id: 'trios', name: 'Tríos', icon: '🏆', desc: 'Combos completos' },
        { id: 'fuentes', name: 'Fuentes', icon: '👨‍👩‍👧‍👦', desc: 'Fuentes para 2 personas' },
        { id: 'porciones', name: 'Porciones y Bebidas', icon: '🥤', desc: 'Acompañamientos y refrescos' }
    ],
    items: [
        // === FRÍOS DEL WARIKE ===
        { id: 1, category: 'frios', name: 'Ceviche de pescado', desc: 'Trozos de pescado fresco marinados en limón y especias.', price: 20 },
        { id: 2, category: 'frios', name: 'Ceviche de pescado en crema de rocoto', desc: 'Ceviche clásico bañado en crema picante de rocoto.', price: 20 },
        { id: 3, category: 'frios', name: 'Ceviche de pescado en ají amarillo', desc: 'Ceviche con salsa cremosa de ají amarillo.', price: 20 },
        { id: 4, category: 'frios', name: 'Ceviche de pescado al olivo', desc: 'Ceviche con crema de aceitunas negras.', price: 20 },
        { id: 5, category: 'frios', name: 'Ceviche carretillero (pescado con pota)', desc: 'Mezcla clásica de ceviche y chicharrón de pota.', price: 20 },
        { id: 6, category: 'frios', name: 'Ceviche de pota con chicharrón de pota', desc: 'Dúo de pota en dos texturas: ceviche y frita.', price: '12/14' },
        { id: 7, category: 'frios', name: 'Ceviche de conchas negras', desc: 'Ceviche intenso preparado con conchas negras.', price: 30 },
        { id: 8, category: 'frios', name: 'Ceviche de langostinos', desc: 'Colas de langostino marinadas en limón.', price: 20 },
        { id: 9, category: 'frios', name: 'Ceviche del Warike del Colorado', desc: 'Especialidad de la casa.', price: 25, badge: 'popular' },
        { id: 10, category: 'frios', name: 'Ceviche U/AL', desc: 'Plato especial de ceviche.', price: 25 },
        { id: 11, category: 'frios', name: 'Cevichop (Rocoto, Ají, Olivo, Clásica)', desc: 'Ceviche servido en copa o vaso para comer al paso.', price: 15 },
        { id: 12, category: 'frios', name: 'Leche de pantera negra', desc: 'Concentrado de jugo de ceviche de conchas negras.', price: 20, badge: 'popular' },

        // === CALIENTES DEL WARIKE ===
        { id: 13, category: 'calientes', name: 'Arroz con marisco', desc: 'Arroz cocido con especias y mixtura de mariscos.', price: 20 },
        { id: 14, category: 'calientes', name: 'Chaufa de marisco', desc: 'Arroz frito estilo oriental con mariscos.', price: 20 },
        { id: 15, category: 'calientes', name: 'Arroz de langostino', desc: 'Arroz preparado con abundantes langostinos.', price: 25 },
        { id: 16, category: 'calientes', name: 'Picante de marisco', desc: 'Guiso picante y cremoso de mariscos con arroz.', price: 25, badge: 'spicy' },

        // === PESCADO FRITO ===
        { id: 17, category: 'pescado-frito', name: 'Truchas', desc: 'Trucha frita dorada.', price: 20 },
        { id: 18, category: 'pescado-frito', name: 'Cabrilla', desc: 'Pescado cabrilla frito entero.', price: 20 },
        { id: 19, category: 'pescado-frito', name: 'Chita', desc: 'Pescado chita frito entero.', price: 25 },
        { id: 20, category: 'pescado-frito', name: 'Lenguado', desc: 'Filete de lenguado frito.', price: 25 },
        { id: 21, category: 'pescado-frito', name: 'Chicano', desc: 'Caldo concentrado de pescado (Chilcano).', price: 10 },

        // === CHICHARRONES Y JALEAS ===
        { id: 22, category: 'chicharrones', name: 'Chicharrón de calamar', desc: 'Aros de calamar fritos y crujientes.', price: 25 },
        { id: 23, category: 'chicharrones', name: 'Chicharrón de pescado', desc: 'Trozos de pescado empanizados y fritos.', price: 20 },
        { id: 24, category: 'chicharrones', name: 'Chicharrón de pescado + ceviche de pescado', desc: 'Combinación de fritura y ceviche.', price: 25 },
        { id: 25, category: 'chicharrones', name: 'Chicharrón de langostino', desc: 'Langostinos fritos al panko o harina.', price: 20 },
        { id: 26, category: 'chicharrones', name: 'Chicharrón de pota', desc: 'Tiras de pota frita crujiente.', price: '12/14' },
        { id: 27, category: 'chicharrones', name: 'Chicharrón de pota + ceviche de pescado', desc: 'Pota frita acompañada de ceviche.', price: 20 },
        { id: 28, category: 'chicharrones', name: 'Jalea de pejerrey', desc: 'Pejerreyes fritos con salsa criolla.', price: 17 },
        { id: 29, category: 'chicharrones', name: 'Pejerrey arrebozado', desc: 'Pejerrey cubierto en masa y frito.', price: 17 },

        // === DÚOS ===
        { id: 30, category: 'duos', name: 'Arroz con marisco + Ceviche mixto', desc: 'Combinación de arroz y ceviche con pota.', price: 20 },
        { id: 31, category: 'duos', name: 'Arroz con marisco + Ceviche de pescado', desc: 'Arroz marino con ceviche de puro pescado.', price: 25 },
        { id: 32, category: 'duos', name: 'Arroz con marisco + Chicharrón de pota', desc: 'Arroz marino con pota frita.', price: 20 },
        { id: 33, category: 'duos', name: 'Arroz con marisco + Leche de tigre', desc: 'Arroz marino con jugo de ceviche concentrado.', price: 20 },
        { id: 34, category: 'duos', name: 'Chaufa de marisco + Ceviche mixto', desc: 'Arroz chaufa con ceviche básico.', price: 20 },
        { id: 35, category: 'duos', name: 'Chaufa de marisco + Ceviche de pescado', desc: 'Arroz chaufa con ceviche clásico.', price: 25 },
        { id: 36, category: 'duos', name: 'Chaufa de marisco + Leche de tigre', desc: 'Arroz chaufa con concentrado de ceviche.', price: 20 },
        { id: 37, category: 'duos', name: 'Chaufa de marisco + Picante de marisco', desc: 'Dos estilos de mariscos calientes.', price: 25 },
        { id: 38, category: 'duos', name: 'Chaufa de marisco + Chicharrón de pota', desc: 'Chaufa con fritura de pota.', price: 20 },
        { id: 39, category: 'duos', name: 'Jalea de pejerrey + Ceviche mixto', desc: 'Pejerrey frito con ceviche.', price: 17 },

        // === ENTRADAS (CAUSAS) ===
        { id: 40, category: 'entradas', name: 'Causa acevichada (Rocoto/Ají/Olivo/Clásica)', desc: 'Masa de papa amarilla rellena y cubierta con ceviche.', price: 18 },
        { id: 41, category: 'entradas', name: 'Causa de tres sabores', desc: 'Trío de causas con diferentes salsas.', price: 25 },

        // === TRÍOS ===
        { id: 42, category: 'trios', name: 'Arroz con marisco + Ceviche mixto + Chicharrón de pota', desc: 'Combinación completa marina clásica.', price: 30 },
        { id: 43, category: 'trios', name: 'Arroz con marisco + Ceviche de pescado + Chicharrón de pota', desc: 'Trío con ceviche de pescado puro.', price: 35 },
        { id: 44, category: 'trios', name: 'Arroz con marisco + Leche de tigre + Chicharrón de pota', desc: 'Trío ideal para resaca.', price: 30, badge: 'popular' },
        { id: 45, category: 'trios', name: 'Arroz con marisco + Causa acevichada + Chicharrón de pota', desc: 'Trío contundente con papa.', price: 30 },
        { id: 46, category: 'trios', name: 'Chaufa de marisco + Ceviche mixto + Chicharrón de pota', desc: 'Versión oriental del trío marino.', price: 30 },
        { id: 47, category: 'trios', name: 'Chaufa de marisco + Ceviche de pescado + Chicharrón de pota', desc: 'Trío chaufa con ceviche premium.', price: 35 },
        { id: 48, category: 'trios', name: 'Chaufa de marisco + Leche de tigre + Chicharrón de pota', desc: 'Chaufa, jugo y fritura.', price: 30 },
        { id: 49, category: 'trios', name: 'Chaufa de marisco + Causa acevichada + Chicharrón de pota', desc: 'Chaufa, causa y fritura.', price: 30 },

        // === FUENTES PARA 2 PERSONAS ===
        { id: 50, category: 'fuentes', name: 'Fuente Arroz con marisco + Ceviche mixto + Chicharrón de pota', desc: 'Plato familiar base de arroz marino.', price: 40 },
        { id: 51, category: 'fuentes', name: 'Fuente Arroz con marisco + Causa acevichada + Chicharrón de pota', desc: 'Plato familiar con causa.', price: 40 },
        { id: 52, category: 'fuentes', name: 'Fuente Arroz con marisco + Cevichop + Chicharrón de pota', desc: 'Plato familiar con ceviche en copa.', price: 40 },
        { id: 53, category: 'fuentes', name: 'Fuente Chaufa de marisco + Ceviche mixto + Chicharrón de pota', desc: 'Plato familiar base de chaufa.', price: 40 },
        { id: 54, category: 'fuentes', name: 'Fuente Jalea mixta del Colorao', desc: 'Gran fuente de frituras mixtas.', price: 40, badge: 'popular' },

        // === PORCIONES Y BEBIDAS ===
        { id: 55, category: 'porciones', name: 'Camote', desc: 'Porción de camote cocido.', price: 4 },
        { id: 56, category: 'porciones', name: 'Yuca', desc: 'Porción de yuca frita o sancochada.', price: 5 },
        { id: 57, category: 'porciones', name: 'Cancha', desc: 'Maíz tostado.', price: 3 },
        { id: 58, category: 'porciones', name: 'Arroz blanco', desc: 'Porción de arroz.', price: 3 },
        { id: 59, category: 'porciones', name: 'Chicha morada (Vaso)', desc: 'Bebida de maíz morado.', price: 1.5 },
        { id: 60, category: 'porciones', name: 'Chicha morada (Jarra/Litro)', desc: 'Jarra de chicha morada.', price: 5 },
        { id: 61, category: 'porciones', name: 'Chicha de jora (Vaso)', desc: 'Bebida fermentada de maíz.', price: 2 },
        { id: 62, category: 'porciones', name: 'Chicha de jora (Jarra)', desc: 'Jarra de chicha de jora.', price: 8 },
        { id: 63, category: 'porciones', name: 'Maracuyá (Vaso)', desc: 'Refresco de fruta.', price: 1.5 },
        { id: 64, category: 'porciones', name: 'Maracuyá (Litro)', desc: 'Jarra de maracuyá.', price: 5 }
    ]
};

// ===========================
// DOM ELEMENTS
// ===========================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const header = $('#header');
const categoriesScroll = $('#categoriesScroll');
const menuContainer = $('#menuContainer');
const searchInput = $('#searchInput');
const searchClear = $('#searchClear');
const modalOverlay = $('#modalOverlay');
const modalCard = $('#modalCard');
const modalClose = $('#modalClose');
const modalTitle = $('#modalTitle');
const modalDesc = $('#modalDesc');
const modalMeta = $('#modalMeta');
const modalPrice = $('#modalPrice');
const modalBadgeContainer = $('#modalBadgeContainer');
const backToTop = $('#backToTop');
const particlesContainer = $('#particles');

// ===========================
// STATE
// ===========================
let activeCategory = 'all';
let searchQuery = '';

// ===========================
// INIT
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    renderCategories();
    renderMenu();
    initEventListeners();
    lucide.createIcons();
});

// ===========================
// PARTICLES
// ===========================
function initParticles() {
    const count = window.innerWidth < 480 ? 8 : 14;
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${Math.random() * 20 + 15}s`;
        particle.style.animationDelay = `${Math.random() * 10}s`;
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        particlesContainer.appendChild(particle);
    }
}

// ===========================
// CATEGORIES
// ===========================
function renderCategories() {
    categoriesScroll.innerHTML = MENU_DATA.categories.map(cat => `
        <button class="category-chip ${cat.id === activeCategory ? 'active' : ''}"
                data-category="${cat.id}"
                aria-label="Filtrar por ${cat.name}"
                id="cat-${cat.id}">
            <span class="category-chip-icon">${cat.icon}</span>
            <span>${cat.name}</span>
        </button>
    `).join('');
}

function setActiveCategory(catId) {
    activeCategory = catId;

    // Update chips
    $$('.category-chip').forEach(chip => {
        chip.classList.toggle('active', chip.dataset.category === catId);
    });

    // Scroll active chip into view
    const activeChip = $(`[data-category="${catId}"]`);
    if (activeChip) {
        activeChip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }

    renderMenu();
}

// ===========================
// PRICE FORMATTING
// ===========================
function formatPrice(price) {
    if (typeof price === 'string') {
        // Handle prices like "12/14"
        return `S/ ${price}`;
    }
    if (Number.isInteger(price)) {
        return `S/ ${price}`;
    }
    return `S/ ${price.toFixed(1)}`;
}

// ===========================
// MENU RENDERING
// ===========================
function getFilteredItems() {
    let items = MENU_DATA.items;

    if (activeCategory !== 'all') {
        items = items.filter(item => item.category === activeCategory);
    }

    if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        items = items.filter(item =>
            item.name.toLowerCase().includes(q) ||
            item.desc.toLowerCase().includes(q)
        );
    }

    return items;
}

function groupItemsByCategory(items) {
    const groups = {};
    items.forEach(item => {
        if (!groups[item.category]) {
            groups[item.category] = [];
        }
        groups[item.category].push(item);
    });
    return groups;
}

function renderMenu() {
    const items = getFilteredItems();

    if (items.length === 0) {
        menuContainer.innerHTML = `
            <div class="menu-empty">
                <div class="menu-empty-icon">
                    <i data-lucide="search-x"></i>
                </div>
                <h3>No encontramos platos</h3>
                <p>Intenta con otra búsqueda o categoría</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    const bannerHTML = `
        <div class="category-banner">
            <div class="category-banner-placeholder">
                <i data-lucide="image" class="category-banner-icon"></i>
                <span>Acá va la imagen</span>
            </div>
        </div>
    `;

    if (activeCategory === 'all' && !searchQuery.trim()) {
        // Show grouped by category
        const groups = groupItemsByCategory(items);
        const categoryOrder = MENU_DATA.categories.filter(c => c.id !== 'all').map(c => c.id);

        menuContainer.innerHTML = categoryOrder
            .filter(catId => groups[catId])
            .map((catId, groupIndex) => {
                const cat = MENU_DATA.categories.find(c => c.id === catId);
                const catItems = groups[catId];
                return `
                    <div class="menu-category-group" style="animation-delay: ${groupIndex * 0.1}s">
                        <div class="menu-category-header">
                            <div class="menu-category-icon">${cat.icon}</div>
                            <div class="menu-category-info">
                                <h2>${cat.name}</h2>
                                <p>${cat.desc || ''}</p>
                            </div>
                        </div>
                        ${bannerHTML}
                        <div class="menu-items-list">
                            ${catItems.map((item, i) => renderItemCard(item, i)).join('')}
                        </div>
                    </div>
                `;
            }).join('');
    } else {
        // Show flat list
        const cat = MENU_DATA.categories.find(c => c.id === activeCategory);
        const headerHTML = activeCategory !== 'all' && cat ? `
            <div class="menu-category-header">
                <div class="menu-category-icon">${cat.icon}</div>
                <div class="menu-category-info">
                    <h2>${cat.name}</h2>
                    <p>${cat.desc || ''}</p>
                </div>
            </div>
            ${bannerHTML}
        ` : '';

        menuContainer.innerHTML = `
            <div class="menu-category-group">
                ${headerHTML}
                <div class="menu-items-list">
                    ${items.map((item, i) => renderItemCard(item, i)).join('')}
                </div>
            </div>
        `;
    }

    lucide.createIcons();
}

function renderItemCard(item, index) {
    const badgeHTML = item.badge ? `
        <span class="menu-item-badge ${item.badge}">
            ${item.badge === 'popular' ? '⭐ Popular' : item.badge === 'new' ? '✨ Nuevo' : '🌶️ Picante'}
        </span>
    ` : '';

    return `
        <article class="menu-item-row" data-item-id="${item.id}" style="animation-delay: ${index * 0.03}s" tabindex="0" aria-label="${item.name}, ${formatPrice(item.price)}">
            <div class="menu-item-row-content">
                <div class="menu-item-row-header">
                    <h3 class="menu-item-name">${item.name}</h3>
                    ${badgeHTML}
                </div>
                <p class="menu-item-desc">${item.desc}</p>
            </div>
            <div class="menu-item-row-price">
                <span class="menu-item-price">${formatPrice(item.price)}</span>
            </div>
        </article>
    `;
}

// ===========================
// MODAL
// ===========================
function openModal(itemId) {
    const item = MENU_DATA.items.find(i => i.id === itemId);
    if (!item) return;

    // Hide the image container since we don't have images
    const modalImgContainer = $('#modalImgContainer');
    if (modalImgContainer) modalImgContainer.style.display = 'none';

    modalTitle.textContent = item.name;
    modalDesc.textContent = item.desc;
    modalPrice.textContent = formatPrice(item.price);

    // Badge
    modalBadgeContainer.innerHTML = item.badge ? `
        <span class="menu-item-badge ${item.badge}" style="position:static; font-size: 0.7rem; padding: 4px 10px;">
            ${item.badge === 'popular' ? '⭐ Popular' : item.badge === 'new' ? '✨ Nuevo' : '🌶️ Picante'}
        </span>
    ` : '';

    // Meta - category info
    const cat = MENU_DATA.categories.find(c => c.id === item.category);
    modalMeta.innerHTML = cat ? `<span class="modal-meta-tag">${cat.icon} ${cat.name}</span>` : '';

    modalOverlay.classList.add('active');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lucide.createIcons();
}

function closeModal() {
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// ===========================
// EVENT LISTENERS
// ===========================
function initEventListeners() {
    // Category chips
    categoriesScroll.addEventListener('click', (e) => {
        const chip = e.target.closest('.category-chip');
        if (chip) {
            setActiveCategory(chip.dataset.category);
        }
    });

    // Menu item click -> modal
    menuContainer.addEventListener('click', (e) => {
        const card = e.target.closest('.menu-item-row');
        if (card) {
            openModal(parseInt(card.dataset.itemId));
        }
    });

    // Menu item keyboard
    menuContainer.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const card = e.target.closest('.menu-item-row');
            if (card) {
                openModal(parseInt(card.dataset.itemId));
            }
        }
    });

    // Modal close
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Search
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchQuery = e.target.value;
        searchClear.style.display = searchQuery ? 'flex' : 'none';
        searchTimeout = setTimeout(() => {
            renderMenu();
        }, 200);
    });

    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        searchClear.style.display = 'none';
        renderMenu();
        searchInput.focus();
    });

    // Scroll events
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    });

    // Back to top
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Prevent modal swipe close on touch
    modalCard.addEventListener('touchmove', (e) => {
        e.stopPropagation();
    });
}

// ===========================
// SCROLL HANDLER
// ===========================
function handleScroll() {
    const scrollY = window.scrollY;

    // Header background
    header.classList.toggle('scrolled', scrollY > 50);

    // Back to top visibility
    backToTop.classList.toggle('visible', scrollY > 600);
}

// ===========================
// TOUCH RIPPLE EFFECT
// ===========================
document.addEventListener('touchstart', (e) => {
    const card = e.target.closest('.menu-item-row');
    if (card) {
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);
    }
}, { passive: true });
