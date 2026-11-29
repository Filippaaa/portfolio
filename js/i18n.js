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
  } else {
    console.warn(`Language ${lang} not found`);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTranslations);
} else {
  initTranslations();
}
