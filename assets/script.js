
/* =========================
   CARTA
========================= */

const abrirCarta = document.getElementById("abrirCarta");
const fecharCarta = document.getElementById("fecharCarta");
const envelopeFrente = document.querySelector(".envelope-frente");
const conteudoCarta = document.getElementById("conteudoCarta");

abrirCarta.addEventListener("click", function() {

    envelopeFrente.style.display = "none";
    conteudoCarta.style.display = "block";

});

fecharCarta.addEventListener("click", function() {

    conteudoCarta.style.display = "none";
    envelopeFrente.style.display = "flex";

});
