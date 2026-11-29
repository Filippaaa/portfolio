
function changeLanguage(language) {
    localStorage.setItem("language", language);

    document.querySelectorAll().forEach(element => {
        const key = element.dataset.i18n;
        element.textContent = translations[language][key];
    });

    document.documentElement.lang = language;
}

const savedLanguage = localStorage.getItem("language") || "en";
changeLanguage(savedLanguage);