const botao = document.getElementById("meubotao");
const texto = document.getElementById("meuTexto");

botao.addEventListener("click", function(){
    texto.classList.toggle("oculto");
});