const prompt = require('prompt-sync')();

let estudantes = [];

while (true) {
    let nome = prompt('Digite o nome do estudante (ou "PARE" para finalizar): ');

    if (nome.toUpperCase() === "PARE") {
        break;
    }

    if (nome.trim() !== "") {
        estudantes.push(nome);
    } else {
        console.log("Por favor, digite um nome válido.");
    }
}

console.log("\n--- Cadastro Finalizado ---");
console.log(`Quantidade de estudantes cadastrados: ${estudantes.length}`);
console.log("Lista de estudantes:");
estudantes.forEach((estudante, index) => {
    console.log(`${index + 1}. ${estudante}`);
});