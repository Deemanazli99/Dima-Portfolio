const languageToggle = document.getElementById("languageToggle");
let currentLanguage = "en";

languageToggle.addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "ar" : "en";
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-en]").forEach((element) => {
        element.textContent = element.dataset[currentLanguage];
    });

    languageToggle.textContent = currentLanguage === "en" ? "AR" : "EN";
});

// CV download dropdown
const cvDropdown = document.getElementById("cvDropdown");
const cvToggle = cvDropdown.querySelector(".dropdown-toggle");

cvToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = cvDropdown.classList.toggle("open");
    cvToggle.setAttribute("aria-expanded", isOpen);
});

document.addEventListener("click", () => {
    cvDropdown.classList.remove("open");
    cvToggle.setAttribute("aria-expanded", "false");
});
