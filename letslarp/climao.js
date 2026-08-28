let temperatura = prompt("Digite a temperatura em celsius:");

temperatura = Number(temperatura);

let mensagem = "";

if (temperatura < 15) {
    mensagem = "ta frio";
} else if (temperatura <= 25) {
    mensagem = "O clima esta otimo";
} else if (temperatura > 35) {
    mensagem = "MUITO hot";
} else {
    mensagem = "quente";
}

document.getElementById("temperatura").textContent =
    "Temperatura informada: " + temperatura + "°C";

document.getElementById("mensagem").textContent = mensagem;

console.log("Temperatura:", temperatura);
console.log("Classificação:", mensagem);