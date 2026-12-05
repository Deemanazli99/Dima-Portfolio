
const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "en";

languageToggle.addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "ar" : "en";

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir =
        currentLanguage === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-en]").forEach((element) => {
        element.textContent = element.dataset[currentLanguage];
    });

    languageToggle.textContent =
        currentLanguage === "en" ? "AR" : "EN";
});
