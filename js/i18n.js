/* ═══════════════════════════════════════════════════════════
   PROMPTFORGE - Internationalization System (ES/EN)
   ═══════════════════════════════════════════════════════════ */

const translations = {
    es: {
        // Navigation
        'nav.features': 'Características',
        'nav.categories': 'Categorías',
        'nav.gallery': 'Galería',
        'nav.contact': 'Contacto',

        // Hero
        'hero.title': 'Prompts que Transforman',
        'hero.title.gradient': 'Tu Creatividad',
        'hero.subtitle': 'Descubre prompts profesionales para Gemini optimizados para generar imágenes y videos impactantes. Resultados espectaculares, sin esfuerzo.',
        'hero.cta': 'Explorar Prompts',
        'hero.cta.secondary': 'Contactar',

        // Features
        'features.title': '¿Por Qué Elegirnos?',
        'features.subtitle': 'Prompts optimizados por expertos para obtener los mejores resultados con Gemini',
        'features.card1.title': 'Prompts Profesionales',
        'features.card1.description': 'Cada prompt está meticulosamente diseñado y testeado para garantizar resultados de alta calidad.',
        'features.card2.title': 'Fácil de Usar',
        'features.card2.description': 'Copia, pega y genera. Sin complicaciones técnicas ni curvas de aprendizaje.',
        'features.card3.title': 'Soporte Personalizado',
        'features.card3.description': 'Te ayudo a personalizar los prompts según tus necesidades específicas.',

        // Categories
        'categories.title': 'Categorías',
        'categories.subtitle': 'Encuentra el estilo perfecto para tu proyecto',
        'categories.realistic': 'Realista',
        'categories.realistic.count': 'Fotografía ultra-realista',
        'categories.anime': 'Anime',
        'categories.anime.count': 'Estilo japonés y manga',
        'categories.video': 'Video',
        'categories.video.count': 'Clips y animaciones',
        'categories.artistic': 'Artístico',
        'categories.artistic.count': 'Estilos únicos y creativos',

        // Gallery
        'gallery.title': 'Galería de Ejemplos',
        'gallery.subtitle': 'Mira lo que puedes crear con nuestros prompts',
        'gallery.badge.new': 'Nuevo',
        'gallery.badge.popular': 'Popular',
        'gallery.badge.premium': 'Premium',

        // Contact
        'contact.title': '¿Listo para Empezar?',
        'contact.subtitle': 'Contáctame para obtener tus prompts personalizados',
        'contact.whatsapp': 'WhatsApp',
        'contact.telegram': 'Telegram',
        'contact.email': 'Email',

        // Footer
        'footer.rights': '© 2025 PromptForge. Todos los derechos reservados.',
    },

    en: {
        // Navigation
        'nav.features': 'Features',
        'nav.categories': 'Categories',
        'nav.gallery': 'Gallery',
        'nav.contact': 'Contact',

        // Hero
        'hero.title': 'Prompts that Transform',
        'hero.title.gradient': 'Your Creativity',
        'hero.subtitle': 'Discover professional Gemini prompts optimized for generating stunning images and videos. Spectacular results, effortlessly.',
        'hero.cta': 'Explore Prompts',
        'hero.cta.secondary': 'Contact',

        // Features
        'features.title': 'Why Choose Us?',
        'features.subtitle': 'Expert-optimized prompts for the best results with Gemini',
        'features.card1.title': 'Professional Prompts',
        'features.card1.description': 'Each prompt is meticulously designed and tested to ensure high-quality results.',
        'features.card2.title': 'Easy to Use',
        'features.card2.description': 'Copy, paste, and generate. No technical complications or learning curves.',
        'features.card3.title': 'Personalized Support',
        'features.card3.description': 'I help you customize prompts according to your specific needs.',

        // Categories
        'categories.title': 'Categories',
        'categories.subtitle': 'Find the perfect style for your project',
        'categories.realistic': 'Realistic',
        'categories.realistic.count': 'Ultra-realistic photography',
        'categories.anime': 'Anime',
        'categories.anime.count': 'Japanese and manga style',
        'categories.video': 'Video',
        'categories.video.count': 'Clips and animations',
        'categories.artistic': 'Artistic',
        'categories.artistic.count': 'Unique and creative styles',

        // Gallery
        'gallery.title': 'Example Gallery',
        'gallery.subtitle': 'See what you can create with our prompts',
        'gallery.badge.new': 'New',
        'gallery.badge.popular': 'Popular',
        'gallery.badge.premium': 'Premium',

        // Contact
        'contact.title': 'Ready to Start?',
        'contact.subtitle': 'Contact me to get your personalized prompts',
        'contact.whatsapp': 'WhatsApp',
        'contact.telegram': 'Telegram',
        'contact.email': 'Email',

        // Footer
        'footer.rights': '© 2025 PromptForge. All rights reserved.',
    }
};

class I18n {
    constructor() {
        this.currentLang = this.getStoredLang() || this.detectLang();
        this.init();
    }

    getStoredLang() {
        return localStorage.getItem('promptforge-lang');
    }

    detectLang() {
        const browserLang = navigator.language.split('-')[0];
        return translations[browserLang] ? browserLang : 'es';
    }

    init() {
        this.updateDOM();
        this.updateButtons();
    }

    setLang(lang) {
        if (translations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('promptforge-lang', lang);
            this.updateDOM();
            this.updateButtons();
        }
    }

    t(key) {
        return translations[this.currentLang][key] || key;
    }

    updateDOM() {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.t(key);

            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        });

        // Update HTML lang attribute
        document.documentElement.lang = this.currentLang;
    }

    updateButtons() {
        document.querySelectorAll('.lang-switcher__btn').forEach(btn => {
            const lang = btn.getAttribute('data-lang');
            btn.classList.toggle('lang-switcher__btn--active', lang === this.currentLang);
        });
    }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    window.i18n = new I18n();

    // Bind language switcher buttons
    document.querySelectorAll('.lang-switcher__btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            window.i18n.setLang(lang);
        });
    });
});
