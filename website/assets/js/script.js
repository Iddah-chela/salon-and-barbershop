const businessData = window.BEAUTYS_SITE_DATA;
let currentLanguage = 'en';
let currentMode = 'salon';
const CTA_DEBUG = true;
window.__beautysAnalyticsEvents = window.__beautysAnalyticsEvents || [];
const pricingState = {
    query: '',
    type: 'all',
    mode: 'all',
    maxPrice: 'all'
};

const iconPaths = {
    scissors: '<path d="M18 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm18 0L20 20m16-6L20 10"/><path d="M20 20 10 30m10-10 10 10"/>',
    palette: '<path d="M12 24a12 12 0 1 1 24 0c0 4-3 6-6 6h-2c-2 0-3 1-3 3s1 3 3 3h2"/><circle cx="20" cy="18" r="1.5"/><circle cx="26" cy="14" r="1.5"/><circle cx="31" cy="19" r="1.5"/>',
    braid: '<path d="M14 10c6 0 6 10 12 10s6-10 12-10m-24 10c6 0 6 10 12 10s6-10 12-10m-24 10c6 0 6 10 12 10s6-10 12-10"/>',
    droplet: '<path d="M24 6c6 8 10 12 10 18a10 10 0 0 1-20 0c0-6 4-10 10-18Z"/>',
    sparkles: '<path d="M24 4l2.5 7.5L34 14l-7.5 2.5L24 24l-2.5-7.5L14 14l7.5-2.5L24 4Z"/><path d="M10 28l1.5 4.5L16 34l-4.5 1.5L10 40l-1.5-4.5L4 34l4.5-1.5L10 28Z"/>',
    'hand-sparkles': '<path d="M13 28c2-2 4-2 6 0l3 3c1 1 3 1 4 0l7-7"/><path d="M16 18c2-2 4-2 6 0l2 2c1 1 2 1 3 0l5-5"/>',
    clipper: '<path d="M10 12h28l-4 8H14l-4-8Z"/><path d="M14 20v12m20-12v12"/><path d="M18 32h12"/>',
    fade: '<path d="M10 28c4-8 8-12 14-12s10 4 14 12"/><path d="M12 20c3-6 7-9 12-9s9 3 12 9"/>',
    beard: '<path d="M14 18c0-5 4-10 10-10s10 5 10 10c0 9-5 18-10 18s-10-9-10-18Z"/><path d="M18 20c2 2 4 3 6 3s4-1 6-3"/>',
    razor: '<path d="M12 14h20l4 4-18 18-6-6V14Z"/><path d="M18 20l6 6"/>',
    'ruler-horizontal': '<path d="M8 24h32"/><path d="M12 20v8m4-6v4m4-8v12m4-6v6m4-8v10m4-6v4m4-8v8"/>',
    'head-side-medical': '<path d="M20 14c0-4 3-8 8-8s8 4 8 8c0 3-1 5-3 7-2 3-3 5-3 9"/><path d="M10 34c3-4 7-6 12-6h4"/>',
    bottle: '<path d="M18 8h12v4l2 4v18H16V16l2-4V8Z"/><path d="M20 8V4h8v4"/>',
    'bottle-droplet': '<path d="M20 6h8v4c0 2 2 3 3 5v18H14V15c1-2 3-3 3-5V6Z"/><path d="M24 20c2 3 3 5 3 7a3 3 0 0 1-6 0c0-2 1-4 3-7Z"/>',
    mask: '<path d="M14 18c0-7 5-12 10-12s10 5 10 12c0 9-5 14-10 14s-10-5-10-14Z"/><path d="M18 20h12"/><path d="M18 25h12"/>',
    soap: '<path d="M14 18c0-3 2-6 6-6h12c4 0 6 3 6 6v10c0 4-2 6-6 6H20c-4 0-6-2-6-6V18Z"/>',
    'spray-can': '<path d="M18 8h10v4h-10z"/><path d="M16 12h14v24H16z"/><path d="M20 16h6m-6 5h6m-6 5h6"/>',
    star: '<path d="M24 6l4.2 10.4L39 18l-8 6.6L33.4 36 24 30.2 14.6 36 16 24.6 8 18l10.8-1.6L24 6Z"/>',
    whatsapp: '<path d="M24 6a18 18 0 0 0-15 28L8 40l6.7-1.9A18 18 0 1 0 24 6Z"/><path d="M18 16c2 8 8 12 14 14"/>',
    user: '<path d="M24 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm-12 16c1-8 7-12 12-12s11 4 12 12"/>',
    flower: '<path d="M24 8c3 0 5 2 5 5 0 4-2 7-5 11-3-4-5-7-5-11 0-3 2-5 5-5Z"/><path d="M24 8c-3 0-5 2-5 5 0 4 2 7 5 11 3-4 5-7 5-11 0-3-2-5-5-5Z"/>',
};

function icon(name, extraClass = '') {
    return `<svg class="ui-icon ${extraClass}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${iconPaths[name] || iconPaths.star}</svg>`;
}

function getModeData() {
    return businessData.modeCopy[currentMode];
}

function getCurrentServices() {
    return currentMode === 'salon' ? businessData.salonServices : businessData.barbershopServices;
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getInitials(name) {
    return String(name)
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join('')
        .toUpperCase();
}

function buildMediaFrame({ src, alt, fallbackTitle, fallbackText, iconName, className = '' }) {
    const escapedTitle = escapeHtml(fallbackTitle);
    const escapedText = escapeHtml(fallbackText || '');
    const escapedAlt = escapeHtml(alt || fallbackTitle);
    const imageMarkup = src
        ? `<img class="media-image" src="${src}" alt="${escapedAlt}" onerror="this.closest('.media-frame').classList.add('media-missing')">`
        : '';
    const iconMarkup = iconName ? `<div class="media-icon">${icon(iconName)}</div>` : '';
    const missingClass = src ? '' : ' media-missing';
    return `
        <div class="media-frame ${className}${missingClass}">
            ${imageMarkup || iconMarkup}
            <div class="media-fallback">
                <span>${escapedTitle}</span>
                <p>${escapedText}</p>
            </div>
        </div>
    `;
}

function getPricingItems() {
    const salonServices = businessData.salonServices.map((service) => ({ ...service, kind: 'service', mode: 'salon' }));
    const barberServices = businessData.barbershopServices.map((service) => ({ ...service, kind: 'service', mode: 'barber' }));
    const products = businessData.products.map((product) => ({ ...product, kind: 'product', mode: 'all' }));
    return [...salonServices, ...barberServices, ...products];
}

function getPricingLabel(item) {
    if (item.kind === 'product') {
        return currentLanguage === 'en' ? item.name_en : item.name_sw;
    }
    return currentLanguage === 'en' ? item.name_en : item.name_sw;
}

function getPricingDescription(item) {
    if (item.kind === 'product') {
        return currentLanguage === 'en' ? item.description_en : item.description_sw;
    }
    return currentLanguage === 'en' ? item.description_en : item.description_sw;
}

function getPricingButtonLabel(item) {
    return item.kind === 'product' ? 'Order on WhatsApp' : 'Book on WhatsApp';
}

function getPricingSummary(items) {
    const count = items.length;
    const filterLabel = pricingState.type === 'service' ? 'services' : pricingState.type === 'product' ? 'products' : 'all items';
    return `${count} ${filterLabel} matching your search`;
}

function setText(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

function applyMode() {
    const modeData = getModeData();
    document.body.dataset.mode = currentMode;
    document.documentElement.style.setProperty('--hero-image', `url("${modeData.heroImage}")`);
    document.querySelectorAll('[data-mode-button]').forEach((button) => {
        button.classList.toggle('active', button.dataset.modeButton === currentMode);
    });
    const modeBadge = document.getElementById('modeBadge');
    if (modeBadge) {
        modeBadge.textContent = modeData.badge;
    }
}

function renderStaticCopy() {
    const modeData = getModeData();
    const copy = modeData[currentLanguage] || modeData.en;

    setText('hero-eyebrow', copy.eyebrow);
    setText('hero-title', copy.title);
    setText('hero-subtitle', copy.subtitle);
    setText('hero-description', copy.description);
    setText('hero-cta-primary', copy.ctaPrimary);
    setText('hero-cta-secondary', copy.ctaSecondary);
    setText('testimonials-title', currentMode === 'salon' ? 'What Salon Clients Say' : 'What Barber Clients Say');
    setText('featured-title', currentMode === 'salon' ? 'Why choose Beauty\'s Salon' : 'Why choose Beauty\'s Barbershop');
    setText('promotions-title', currentMode === 'salon' ? 'Salon Offers' : 'Barber Offers');
    setText('promotions-subtitle', currentMode === 'salon' ? 'Current salon deals and first-time welcome perks.' : 'Current barber deals and client loyalty perks.');
    setText('services-title', currentMode === 'salon' ? 'Salon Services' : 'Barbershop Services');
    setText('services-subtitle', currentMode === 'salon' ? 'Curated salon treatments with a luxury finish.' : 'Sharp barber work with a premium feel.');
    setText('pricing-title', currentMode === 'salon' ? 'Salon Pricing' : 'Barbershop Pricing');
    setText('pricing-subtitle', currentMode === 'salon' ? 'Transparent salon pricing for every treatment.' : 'Transparent barber pricing for every service.');
    setText('gallery-title', currentMode === 'salon' ? 'Salon Gallery' : 'Barbershop Gallery');
    setText('gallery-subtitle', currentMode === 'salon' ? 'Color, styling, and calm premium spaces.' : 'Fades, clean lines, and barber detail shots.');
    setText('about-title', currentMode === 'salon' ? 'About Beauty\'s Salon' : 'About Beauty\'s Barbershop');
    setText('about-subtitle', currentMode === 'salon' ? 'Meet our team' : 'Meet our team');
    setText('products-title', currentMode === 'salon' ? 'Salon Products' : 'Barber Products');
    setText('products-subtitle', currentMode === 'salon' ? 'Care products selected for healthy, glossy hair.' : 'Grooming products selected for barber-level finish.');
    setText('faq-title', 'Frequently Asked Questions');
    setText('faq-subtitle', currentMode === 'salon' ? 'Salon booking, services, and product answers.' : 'Barber booking, services, and grooming answers.');

    const highlights = document.getElementById('heroHighlights');
    if (highlights) {
        highlights.innerHTML = copy.highlights.map((item) => `<span class="hero-chip">${item}</span>`).join('');
    }

    const stats = document.getElementById('heroStats');
    if (stats) {
        stats.innerHTML = modeData.stats.map((stat) => `<div class="hero-stat"><strong>${stat.value}</strong><span>${stat.label}</span></div>`).join('');
    }

    const sidecard = document.getElementById('heroSidecard');
    if (sidecard) {
        sidecard.innerHTML = `
            <div class="hero-sidecard-top">
                <div class="hero-sidecard-icon">${icon(currentMode === 'salon' ? 'flower' : 'clipper')}</div>
                <div>
                    <div class="sidecard-label">${copy.eyebrow}</div>
                    <div class="sidecard-title">${copy.title}</div>
                </div>
            </div>
            <p class="hero-sidecard-copy">${copy.description}</p>
            <div class="hero-sidecard-cta">
                <button class="btn btn-primary btn-block" onclick="changePage('services')">${currentMode === 'salon' ? 'View Salon Services' : 'View Barber Services'}</button>
                <button class="btn btn-secondary btn-block" onclick="setMode(currentMode === 'salon' ? 'barber' : 'salon')">${currentMode === 'salon' ? 'Switch to Barber' : 'Switch to Salon'}</button>
            </div>
        `;
    }

    const intro = document.getElementById('aboutIntroText');
    if (intro) {
        intro.textContent = currentMode === 'salon'
            ? 'Beauty\'s Salon feels warm, polished, and intentionally luxurious, with service that keeps hair healthy and styling that lasts.'
            : 'Beauty\'s Barbershop is built for clean fades, crisp beard work, and a sharp premium client experience from start to finish.';
    }

    const modeBanner = document.getElementById('modeBanner');
    if (modeBanner) {
        modeBanner.textContent = `${modeData.badge} · ${businessData.business.city}`;
    }
}

function changePage(pageName) {
    document.querySelectorAll('.page').forEach((page) => page.classList.remove('active'));
    const target = document.getElementById(pageName);
    if (target) {
        target.classList.add('active');
    }
    document.querySelectorAll('.nav-link').forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageName) {
            link.classList.add('active');
        }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleNavMenu(button) {
    const navbar = document.querySelector('.navbar');
    if (!navbar) {
        return;
    }
    const isOpen = navbar.classList.toggle('nav-open');
    if (button) {
        button.setAttribute('aria-expanded', String(isOpen));
    }
}

function renderServices() {
    const container = document.getElementById('servicesGrid');
    if (!container) {
        return;
    }
    const services = getCurrentServices();
    container.innerHTML = services.map((service) => `
        <article class="service-card ${currentMode}">
            ${buildMediaFrame({
                src: service.image,
                alt: service.imageAlt,
                fallbackTitle: currentLanguage === 'en' ? service.name_en : service.name_sw,
                fallbackText: service.duration,
                iconName: service.icon,
                className: 'service-media'
            })}
            <div class="service-topline">${currentMode === 'salon' ? 'Salon Service' : 'Barber Service'}</div>
            <h3 class="service-name">${currentLanguage === 'en' ? service.name_en : service.name_sw}</h3>
            <div class="service-meta">
                <span>${icon('sparkles', 'inline-mini')} ${service.duration}</span>
                <span>KSH ${service.price.toLocaleString()}</span>
            </div>
            <p class="service-description">${currentLanguage === 'en' ? service.description_en : service.description_sw}</p>
            <div class="service-actions">
                <button class="btn btn-secondary" onclick="orderService('${service.id}')" aria-label="Book ${currentLanguage === 'en' ? service.name_en : service.name_sw} on WhatsApp">Book on WhatsApp</button>
            </div>
        </article>
    `).join('');
}

function renderPricing() {
    const container = document.getElementById('pricingGrid');
    if (!container) {
        return;
    }
    const query = pricingState.query.trim().toLowerCase();
    const maxPrice = pricingState.maxPrice === 'all' ? Number.POSITIVE_INFINITY : Number(pricingState.maxPrice);
    const items = getPricingItems().filter((item) => {
        const label = getPricingLabel(item).toLowerCase();
        const description = getPricingDescription(item).toLowerCase();
        const haystack = `${label} ${description} ${item.mode}`;
        const matchesQuery = !query || haystack.includes(query);
        const matchesType = pricingState.type === 'all' || pricingState.type === item.kind;
        const matchesMode = pricingState.mode === 'all' || item.kind === 'product' || pricingState.mode === item.mode;
        const matchesPrice = item.price <= maxPrice;
        return matchesQuery && matchesType && matchesMode && matchesPrice;
    });

    const pricingSummary = document.getElementById('pricingSummary');
    if (pricingSummary) {
        pricingSummary.textContent = getPricingSummary(items);
    }

    container.innerHTML = items.map((item) => `
        <div class="pricing-row reveal-item ${item.kind} ${item.mode}">
            <div class="pricing-cell pricing-main">
                <span class="pricing-badge">${item.kind === 'service' ? (item.mode === 'salon' ? 'Salon Service' : 'Barber Service') : 'Product'}</span>
                <h3 class="pricing-name">${getPricingLabel(item)}</h3>
            </div>
            <div class="pricing-cell pricing-meta">
                <span class="pricing-label">${item.kind === 'service' ? 'Duration' : 'Order note'}</span>
                <span class="pricing-duration">${item.kind === 'service' ? item.duration : 'Tap to order'}</span>
            </div>
            <div class="pricing-cell pricing-price">
                <span class="pricing-label">Price</span>
                <span class="price-amount">KSH ${item.price.toLocaleString()}</span>
            </div>
            <div class="pricing-cell pricing-action">
                <button class="btn btn-secondary" type="button" onclick="${item.kind === 'service' ? `orderService('${item.id}')` : `orderProduct('${item.id}')`}">${getPricingButtonLabel(item)}</button>
            </div>
        </div>
    `).join('');

    setupRevealObserver();
}

function renderTestimonials() {
    const container = document.getElementById('testimonialsGrid');
    if (!container) {
        return;
    }
    container.innerHTML = businessData.testimonials.map((testimonial) => `
        <article class="testimonial-card reveal-item">
            <div class="testimonial-rating">${Array.from({ length: testimonial.rating }).map(() => icon('star', 'star-mini')).join('')}</div>
            <p class="testimonial-text">${currentLanguage === 'en' ? testimonial.text_en : testimonial.text_sw}</p>
            <div class="testimonial-author">${testimonial.name}</div>
            <div class="testimonial-service">${testimonial.service}</div>
        </article>
    `).join('');
}

function renderStaff() {
    const container = document.getElementById('staffGrid');
    if (!container) {
        return;
    }
    container.innerHTML = businessData.staff.map((member) => `
        <article class="staff-card reveal-item">
            <div class="staff-avatar">
                <span class="staff-initials">${getInitials(member.name)}</span>
                <span class="staff-avatar-label">Team</span>
            </div>
            <div class="staff-info">
                <h3 class="staff-name">${member.name}</h3>
                <div class="staff-role">${currentLanguage === 'en' ? member.role_en : member.role_sw}</div>
                <div class="staff-specialty">${member.specialty}</div>
                <p class="staff-bio">${currentLanguage === 'en' ? member.bio_en : member.bio_sw}</p>
            </div>
        </article>
    `).join('');
}

function renderProducts() {
    const container = document.getElementById('productsGrid');
    if (!container) {
        return;
    }
    container.innerHTML = businessData.products.map((product) => `
        <article class="product-card reveal-item">
            ${buildMediaFrame({
                src: product.image,
                alt: product.imageAlt,
                fallbackTitle: currentLanguage === 'en' ? product.name_en : product.name_sw,
                fallbackText: `KSH ${product.price.toLocaleString()}`,
                iconName: product.icon || 'bottle',
                className: 'product-media'
            })}
            <div class="product-info">
                <h3 class="product-name">${currentLanguage === 'en' ? product.name_en : product.name_sw}</h3>
                <p class="product-description">${currentLanguage === 'en' ? product.description_en : product.description_sw}</p>
                <div class="product-price">KSH ${product.price.toLocaleString()}</div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="orderProduct('${product.id}')" aria-label="Order ${currentLanguage === 'en' ? product.name_en : product.name_sw} on WhatsApp">Order on WhatsApp</button>
                </div>
            </div>
        </article>
    `).join('');
}

function renderFAQ() {
    const container = document.getElementById('faqGrid');
    if (!container) {
        return;
    }
    container.innerHTML = businessData.faq.map((item, index) => `
        <article class="faq-item reveal-item ${index === 0 ? 'active' : ''}">
            <button class="faq-question" type="button" onclick="toggleFAQ(this.parentElement)">
                <span>${currentLanguage === 'en' ? item.question_en : item.question_sw}</span>
                <span class="faq-icon">${icon('sparkles', 'faq-mini')}</span>
            </button>
            <div class="faq-answer">${currentLanguage === 'en' ? item.answer_en : item.answer_sw}</div>
        </article>
    `).join('');
}

function renderPromotions() {
    const container = document.getElementById('promotionsGrid');
    if (!container) {
        return;
    }
    container.innerHTML = businessData.promotions.map((promotion) => `
        <article class="promo-card reveal-item">
            <div class="promo-label">${currentMode === 'salon' ? 'Salon Offer' : 'Barber Offer'}</div>
            <h3 class="promo-title">${currentLanguage === 'en' ? promotion.title_en : promotion.title_sw}</h3>
            <p class="promo-text">${currentLanguage === 'en' ? promotion.description_en : promotion.description_sw}</p>
        </article>
    `).join('');
}

function setupPricingControls() {
    const searchInput = document.getElementById('pricingSearch');
    const modeFilter = document.getElementById('pricingModeFilter');
    const priceFilter = document.getElementById('pricingPriceFilter');

    if (searchInput && !searchInput.dataset.bound) {
        searchInput.dataset.bound = 'true';
        searchInput.addEventListener('input', () => {
            pricingState.query = searchInput.value;
            renderPricing();
        });
    }

    if (modeFilter && !modeFilter.dataset.bound) {
        modeFilter.dataset.bound = 'true';
        modeFilter.addEventListener('change', () => {
            pricingState.mode = modeFilter.value;
            renderPricing();
        });
    }

    if (priceFilter && !priceFilter.dataset.bound) {
        priceFilter.dataset.bound = 'true';
        priceFilter.addEventListener('change', () => {
            pricingState.maxPrice = priceFilter.value;
            renderPricing();
        });
    }

    document.querySelectorAll('[data-pricing-filter]').forEach((button) => {
        if (button.dataset.bound) {
            return;
        }
        button.dataset.bound = 'true';
        button.addEventListener('click', () => {
            pricingState.type = button.dataset.pricingFilter || 'all';
            document.querySelectorAll('[data-pricing-filter]').forEach((item) => item.classList.toggle('active', item === button));
            renderPricing();
        });
    });
}

function renderModeControls() {
    document.querySelectorAll('[data-mode-button]').forEach((button) => {
        button.classList.toggle('active', button.dataset.modeButton === currentMode);
    });
}

function renderThemeIcons() {
    document.querySelectorAll('[data-icon]').forEach((element) => {
        element.innerHTML = icon(element.dataset.icon, element.dataset.iconClass || '');
    });
}

function renderAll() {
    if (window.updateTranslations) {
        window.updateTranslations();
    }
    setupPricingControls();
    renderStaticCopy();
    renderModeControls();
    renderThemeIcons();
    renderServices();
    renderPricing();
    renderTestimonials();
    renderStaff();
    renderProducts();
    renderFAQ();
    renderPromotions();
    setupRevealObserver();
}

function toggleFAQ(element) {
    element.classList.toggle('active');
}

function bookNow() {
    const message = encodeURIComponent(`Hi! I would like to book an appointment at Beauty's Salon & Barbershop. I am interested in the ${currentMode === 'salon' ? 'salon' : 'barber'} services.`);
    window.open(`https://wa.me/${businessData.business.whatsapp.replace(/\+/g, '')}?text=${message}`, '_blank');
}

function orderViaWhatsApp() {
    const message = encodeURIComponent('Hi! I would like to browse and order products from Beauty\'s Salon & Barbershop. Please send the current list.');
    window.open(`https://wa.me/${businessData.business.whatsapp.replace(/\+/g, '')}?text=${message}`, '_blank');
}

/* WhatsApp helpers and CTA tracking */
function buildWhatsAppUrl(message) {
    const phone = (businessData.business.whatsapp || businessData.business.phone || '').replace(/[^0-9+]/g, '');
    const cleaned = phone.replace(/^\+/, '');
    return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}

function trackCTA(action, label) {
    try {
        if (CTA_DEBUG) console.log('trackCTA', action, label);
        // push structured payload for Tag Manager if available
        if (window.dataLayer && Array.isArray(window.dataLayer)) {
            const payload = { event: 'cta_click', cta_action: action, cta_label: label };
            window.dataLayer.push(payload);
            window.__beautysAnalyticsEvents.push({ source: 'dataLayer', payload, timestamp: new Date().toISOString() });
        }
        // send GA4 friendly event if gtag is present
        if (typeof window.gtag === 'function') {
            const gtagPayload = { content_type: 'cta', item_id: label, event_category: 'CTA', event_label: label };
            window.gtag('event', 'select_content', gtagPayload);
            window.__beautysAnalyticsEvents.push({ source: 'gtag', payload: { event: 'select_content', ...gtagPayload }, timestamp: new Date().toISOString() });
        }
    } catch (e) {
        if (CTA_DEBUG) console.warn('trackCTA error', e);
    }
}

function orderService(serviceId) {
    const services = getCurrentServices();
    const service = services.find(s => s.id === serviceId);
    if (!service) return;
    const name = currentLanguage === 'en' ? service.name_en : service.name_sw;
    const message = `Hi! I would like to book the service: ${name} (${serviceId}). Preferred date/time: `;
    trackCTA('order_service', `${serviceId} - ${name}`);
    showToast('Opening WhatsApp...');
    window.open(buildWhatsAppUrl(message), '_blank');
}

function orderProduct(productId) {
    const product = businessData.products.find(p => p.id === productId);
    if (!product) return;
    const name = currentLanguage === 'en' ? product.name_en : product.name_sw;
    const message = `Hi! I would like to order: ${name} (${productId}). Qty: 1. Delivery/Pickup: `;
    trackCTA('order_product', `${productId} - ${name}`);
    showToast('Opening WhatsApp...');
    window.open(buildWhatsAppUrl(message), '_blank');
}

/* Small confirmation toast */
function showToast(text, duration = 2200) {
    try {
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = text;
        container.appendChild(toast);
        // allow styles to apply
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, duration);
    } catch (e) {
        // fallback: console log
        console.log(text);
    }
}

function setupRevealObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal-item').forEach((item) => observer.observe(item));
}

function loadStoredState() {
    const savedLanguage = localStorage.getItem('beautysLanguage');
    const savedMode = localStorage.getItem('beautysMode');
    if (savedLanguage === 'sw') {
        currentLanguage = 'sw';
    }
    if (savedMode === 'barber') {
        currentMode = 'barber';
    }
    const langButton = document.getElementById('langToggle');
    if (langButton) {
        langButton.textContent = currentLanguage === 'en' ? 'Sw' : 'En';
    }
}

function setMode(mode) {
    currentMode = mode === 'barber' ? 'barber' : 'salon';
    localStorage.setItem('beautysMode', currentMode);
    applyMode();
    renderAll();
}

function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'sw' : 'en';
    localStorage.setItem('beautysLanguage', currentLanguage);
    const langButton = document.getElementById('langToggle');
    if (langButton) {
        langButton.textContent = currentLanguage === 'en' ? 'Sw' : 'En';
    }
    renderAll();
}

document.addEventListener('DOMContentLoaded', () => {
    loadStoredState();
    applyMode();
    setupPricingControls();
    renderAll();
    changePage('home');
});

window.changePage = changePage;
window.toggleNavMenu = toggleNavMenu;
window.setMode = setMode;
window.toggleLanguage = toggleLanguage;
window.bookNow = bookNow;
window.orderViaWhatsApp = orderViaWhatsApp;
window.trackCTA = trackCTA;
window.toggleFAQ = toggleFAQ;
window.renderAll = renderAll;
