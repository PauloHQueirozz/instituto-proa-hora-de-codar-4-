const prompt = require('prompt-sync')();

const planetas = ["Terra", "Marte", "Plutão", "Vênus", "Júpiter", "Saturno"];

let busca = prompt('Digite o nome de um planeta: ');

// Ajusta a primeira letra para maiúscula e as outras para minúscula
let buscaFormatada = busca.charAt(0).toUpperCase() + busca.slice(1).toLowerCase();

if (planetas.includes(buscaFormatada)) {
    console.log(`Sim, o planeta ${buscaFormatada} está na lista!`);
} else {
    console.log(`O planeta ${busca} não foi encontrado na lista.`);
}