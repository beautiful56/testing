/* ============================================
   TRIMIVI — i18n.js (Multi-Language System)
   ============================================ */

const i18n = {
  currentLang: 'en',
  translations: {},
  supportedLangs: ['en', 'id', 'zh'],
  langNames: { en: 'English', id: 'Bahasa', zh: '中文' },
  langFlags: { en: '🇬🇧', id: '🇮🇩', zh: '🇨🇳' },

  async init() {
    // Detect language from localStorage or browser
    const savedLang = localStorage.getItem('trimivi_lang');
    if (savedLang && this.supportedLangs.includes(savedLang)) {
      this.currentLang = savedLang;
    } else {
      const browserLang = navigator.language.slice(0, 2);
      if (this.supportedLangs.includes(browserLang)) {
        this.currentLang = browserLang;
      }
    }

    await this.loadTranslation(this.currentLang);
    this.applyTranslations();
    this.updateLangSwitcher();

    // Listen for language change events
    document.addEventListener('langChanged', () => {
      this.applyTranslations();
      this.updateLangSwitcher();
    });
  },

  async loadTranslation(lang) {
    if (this.translations[lang]) return;
    try {
      const resp = await fetch(`lang/${lang}.json`);
      if (resp.ok) {
        this.translations[lang] = await resp.json();
      }
    } catch (e) {
      console.warn(`Failed to load translation for ${lang}:`, e);
    }
  },

  async changeLanguage(lang) {
    if (!this.supportedLangs.includes(lang)) return;
    this.currentLang = lang;
    localStorage.setItem('trimivi_lang', lang);
    await this.loadTranslation(lang);
    document.dispatchEvent(new CustomEvent('langChanged', { detail: { lang } }));
  },

  t(key) {
    const keys = key.split('.');
    let val = this.translations[this.currentLang];
    for (const k of keys) {
      if (val && typeof val === 'object') {
        val = val[k];
      } else {
        return key; // fallback to key
      }
    }
    return val || key;
  },

  applyTranslations() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = this.t(key);
      if (val && val !== key) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = val;
        } else {
          el.textContent = val;
        }
      }
    });

    // Update elements with data-i18n-html (for HTML content)
    const htmlElements = document.querySelectorAll('[data-i18n-html]');
    htmlElements.forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const val = this.t(key);
      if (val && val !== key) {
        el.innerHTML = val;
      }
    });

    // Update page title
    const titleEl = document.querySelector('[data-i18n-title]');
    if (titleEl) {
      document.title = this.t(titleEl.getAttribute('data-i18n-title'));
    }

    // Update lang attribute
    document.documentElement.lang = this.currentLang;
  },

  updateLangSwitcher() {
    const btn = document.querySelector('.lang-switcher-btn .lang-text');
    if (btn) {
      btn.textContent = this.currentLang.toUpperCase();
    }

    const flag = document.querySelector('.lang-switcher-btn .lang-flag');
    if (flag) {
      flag.textContent = this.langFlags[this.currentLang];
    }

    // Update active state in dropdown
    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === this.currentLang);
    });
  }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  i18n.init();
});
