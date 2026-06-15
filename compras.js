const prompt = require('prompt-sync')();

let frutas = ["Maçã", "Banana", "Laranja", "Uva", "Morango"];

while (frutas.length > 0) {
    console.log("\n--- Lista de Compras Atual ---");
    console.log(frutas.join(", "));

    let frutaParaRemover = prompt('Digite o nome da fruta que deseja retirar: ');
    
    let frutaFormatada = frutaParaRemover.charAt(0).toUpperCase() + frutaParaRemover.slice(1).toLowerCase();

    let indice = frutas.indexOf(frutaFormatada);

    if (indice !== -1) {
        frutas.splice(indice, 1);
        console.log("Fruta foi retirada da lista.");
    } else {
        console.log("Fruta indisponível no nosso mercado.");
    }
}

console.log("\nLista de compras finalizada.");