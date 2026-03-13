// Botão aceitar chamado

const botoes = document.querySelectorAll(".accept")

botoes.forEach(function(botao){

botao.addEventListener("click",function(){

botao.innerText = "Em Atendimento"
botao.style.background = "#4CAF50"

})

})