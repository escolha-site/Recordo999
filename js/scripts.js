
const texto = document.getElementById("escrita");
const salvar = document.getElementById("salvar");
const apagar = document.getElementById("apagar");
const mensagem = document.getElementById("mensagem");

// Recupera o texto salvo
texto.value = localStorage.getItem("anotacoes") || "";

// Salvar
salvar.addEventListener("click", () => {
    localStorage.setItem("anotacoes", texto.value);
    mensagem.textContent = "Texto salvo!";
});

// Apagar
apagar.addEventListener("click", () => {
    texto.value = "";
    localStorage.removeItem("anotacoes");
    mensagem.textContent = "Anotações apagadas!";
});

window.addEventListener("scroll", () => {
    const amrika = document.getElementById("amrika");

    if (window.scrollY > 30) {
        amrika.classList.add("deslocado");
    } else {
        amrika.classList.remove("deslocado");
    }
});