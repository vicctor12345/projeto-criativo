// Animação suave no scroll das seções
const sections = document.querySelectorAll(".secao");

window.addEventListener("scroll", () => {
    sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        if (rect.top < window.innerHeight - 120) {
            sec.style.opacity = "1";
            sec.style.transform = "translateY(0px)";
        }
    });
});

// Efeitos de entrada
sections.forEach(sec => {
    sec.style.opacity = "0";
    sec.style.transform = "translateY(40px)";
    sec.style.transition = "0.7s ease";
});