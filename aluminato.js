// ==========================
// MENU RESPONSIVO
// ==========================

const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
});

// Fecha o menu ao clicar em um link

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });
});

// ==========================
// BOTÃO VOLTAR AO TOPO
// ==========================

const topo = document.getElementById("topo");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topo.style.display = "flex";
    } else {
        topo.style.display = "none";
    }

});

topo.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ==========================
// ANIMAÇÃO AO ROLAR
// ==========================

const elementos = document.querySelectorAll(".card, .servico, section h2, .texto, form");

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.style.opacity = "1";
            entrada.target.style.transform = "translateY(0)";
        }

    });

}, {
    threshold: 0.2
});

elementos.forEach((el) => {

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "0.7s";

    observador.observe(el);

});

// ==========================
// FORMULÁRIO
// ==========================

const formulario = document.querySelector("form");

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Mensagem enviada com sucesso! Em um site real, ela seria encaminhada para a empresa.");

    formulario.reset();

});

// ==========================
// EFEITO HEADER
// ==========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "#0b0b0b";
        header.style.padding = "14px 8%";

    } else {

        header.style.background = "#111";
        header.style.padding = "18px 8%";

    }

});