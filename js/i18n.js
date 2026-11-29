function initTranslations() {
  if (typeof translation === 'undefined') {
    console.warn('Translation object not found');
    return;
  }

  const lang = localStorage.getItem('lang') || 'en';

  if (!translation[lang]) {
    console.warn(`Language ${lang} not found, falling back to English`);
    return;
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translation[lang][key]) {
      el.textContent = translation[lang][key];
    } else {
      console.warn(`Translation key not found: ${key}`);
    }
  });
}

function setLanguage(lang) {
  if (typeof translation === 'undefined') {
    console.warn('Translation object not found');
    return;
  }

  if (translation[lang]) {
    localStorage.setItem('lang', lang);
    initTranslations();
    updateLanguageButtonStyles(lang);
  } else {
    console.warn(`Language ${lang} not found`);
  }
}

function updateLanguageButtonStyles(lang) {
  document.querySelectorAll('button[onClick*="setLanguage"]').forEach(btn => {
    btn.classList.remove('underline');
    if (btn.textContent.trim() === lang) {
      btn.classList.add('underline');
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initTranslations();
    const lang = localStorage.getItem('lang') || 'en';
    updateLanguageButtonStyles(lang);
  });
} else {
  initTranslations();
  const lang = localStorage.getItem('lang') || 'en';
  updateLanguageButtonStyles(lang);
}
