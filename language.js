// ==============================
// LANGUAGE TRANSLATIONS
// ==============================
const translations = {
    fr: {
        title: "Demande de Prêt",
        subtitle: "Remplissez le formulaire ci-dessous",
        fullname: "Nom Complet",
        phone: "Numéro de Téléphone",
        amount: "Montant du Prêt",
        apply: "Soumettre la Demande"
    },

    sw: {
        title: "Maombi ya Mkopo",
        subtitle: "Jaza fomu hapa chini",
        fullname: "Jina Kamili",
        phone: "Nambari ya Simu",
        amount: "Kiasi cha Mkopo",
        apply: "Tuma Ombi"
    },

    en: {
        title: "Loan Application",
        subtitle: "Fill in the form below",
        fullname: "Full Name",
        phone: "Phone Number",
        amount: "Loan Amount",
        apply: "Submit Application"
    }
};

// ==============================
// CHANGE LANGUAGE
// ==============================
function changeLanguage(lang) {

    localStorage.setItem("selectedLanguage", lang);

    // Text
    const title = document.getElementById("title");
    if (title) title.textContent = translations[lang].title;

    const subtitle = document.getElementById("subtitle");
    if (subtitle) subtitle.textContent = translations[lang].subtitle;

    // Placeholders
    const fullname = document.getElementById("fullname");
    if (fullname) fullname.placeholder = translations[lang].fullname;

    const phone = document.getElementById("phone");
    if (phone) phone.placeholder = translations[lang].phone;

    const amount = document.getElementById("amount");
    if (amount) amount.placeholder = translations[lang].amount;

    // Buttons
    const applyBtn = document.getElementById("applyBtn");
    if (applyBtn) applyBtn.textContent = translations[lang].apply;
}

// ==============================
// LOAD SAVED LANGUAGE
// ==============================
document.addEventListener("DOMContentLoaded", () => {

    const savedLang =
        localStorage.getItem("selectedLanguage") || "fr";

    const selector = document.getElementById("lang-select");

    if (selector) {
        selector.value = savedLang;
    }

    changeLanguage(savedLang);

});
