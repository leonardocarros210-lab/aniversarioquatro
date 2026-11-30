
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


/* =========================
   QUIZ
========================= */

const alternativas = document.querySelectorAll(".alternativa");
const feedback = document.getElementById("feedback");
const reiniciarQuiz = document.getElementById("reiniciarQuiz");

alternativas.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const resposta = botao.dataset.resposta;

        if (resposta === "correta") {

            feedback.textContent = "Acertou! 🎉";
            feedback.style.color = "#7551a6";

        } else {

            feedback.textContent = "Ops! Tente novamente. 😅";
            feedback.style.color = "#d94f87";

        }

        alternativas.forEach(function(opcao) {
            opcao.disabled = true;
        });

    });

});


/* REINICIAR QUIZ */

reiniciarQuiz.addEventListener("click", function() {

    feedback.textContent = "";

    alternativas.forEach(function(botao) {

        botao.disabled = false;

    });

});


/* =========================
   PRESENTE FINAL
========================= */

const botaoPresente = document.getElementById("botaoPresente");
const mensagemPresente = document.getElementById("mensagemPresente");

botaoPresente.addEventListener("click", function() {

    mensagemPresente.style.display = "block";

    botaoPresente.textContent = "PRESENTE ABERTO ❤️";

    botaoPresente.disabled = true;

    mensagemPresente.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});
