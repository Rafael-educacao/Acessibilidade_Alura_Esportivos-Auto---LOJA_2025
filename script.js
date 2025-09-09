let tamanhoFonte = 16; // tamanho inicial da fonte

function mudarFonte(valor) {
    tamanhoFonte += valor;
    if (tamanhoFonte < 10) tamanhoFonte = 10; // limite mínimo
    if (tamanhoFonte > 30) tamanhoFonte = 30; // limite máximo

    // pega todos os elementos com a classe "texto-ajustavel"
    const textos = document.querySelectorAll(".texto-ajustavel");
    textos.forEach(elemento => {
        elemento.style.fontSize = tamanhoFonte + "px";
    });
}

function toggleMenu() {
    const menu = document.getElementById("menuFontes");
    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}
