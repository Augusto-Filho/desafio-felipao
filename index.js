// Desafio Classificador de Nível de Herói

// Variáveis para armazenar o nome e a XP do herói
let nomeDoHeroi = "Arqueiro Sombrio";
let xpDoHeroi = 8500; // Altere este valor para testar diferentes níveis
let nivelDoHeroi;

// Estrutura de Decisão (if-else if-else) para classificar o nível
if (xpDoHeroi < 1000) {
    nivelDoHeroi = "Ferro";
} else if (xpDoHeroi >= 1001 && xpDoHeroi <= 2000) {
    nivelDoHeroi = "Bronze";
} else if (xpDoHeroi >= 2001 && xpDoHeroi <= 5000) {
    nivelDoHeroi = "Prata";
} else if (xpDoHeroi >= 5001 && xpDoHeroi <= 7000) {
    nivelDoHeroi = "Ouro";
} else if (xpDoHeroi >= 7001 && xpDoHeroi <= 8000) {
    nivelDoHeroi = "Platina";
} else if (xpDoHeroi >= 8001 && xpDoHeroi <= 9000) {
    nivelDoHeroi = "Ascendente";
} else if (xpDoHeroi >= 9001 && xpDoHeroi <= 10000) {
    nivelDoHeroi = "Imortal";
} else if (xpDoHeroi >= 10001) {
    // A condição de 10.001 ou mais cobre o restante das possibilidades
    nivelDoHeroi = "Radiante";
} else {
    // Caso algum valor de XP negativo ou inválido seja inserido
    nivelDoHeroi = "Desconhecido (XP Inválida)";
}

// Saída final com interpolação de string (template literal)
console.log(`O Herói de nome **${nomeDoHeroi}** está no nível de **${nivelDoHeroi}**`);

// --- BÔNUS: Exemplo com Laço de Repetição para testar vários heróis (opcional) ---
console.log("\n--- Teste Rápido com Laço de Repetição ---");

const heroisParaTeste = [
    { nome: "Ferrugem", xp: 500 },
    { nome: "Bronzão", xp: 1500 },
    { nome: "Prateado", xp: 4500 },
    { nome: "Aurelio", xp: 6000 },
    { nome: "Platinado", xp: 7800 },
    { nome: "Ascendida", xp: 8999 },
    { nome: "Imortaluz", xp: 9500 },
    { nome: "Radiantez", xp: 10001 }
];

// O laço de repetição itera sobre o array de heróis
for (let i = 0; i < heroisParaTeste.length; i++) {
    let heroi = heroisParaTeste[i];
    let nivelTeste;

    // A mesma lógica de classificação é aplicada
    if (heroi.xp < 1000) {
        nivelTeste = "Ferro";
    } else if (heroi.xp >= 1001 && heroi.xp <= 2000) {
        nivelTeste = "Bronze";
    } else if (heroi.xp >= 2001 && heroi.xp <= 5000) {
        nivelTeste = "Prata";
    } else if (heroi.xp >= 5001 && heroi.xp <= 7000) {
        nivelTeste = "Ouro";
    } else if (heroi.xp >= 7001 && heroi.xp <= 8000) {
        nivelTeste = "Platina";
    } else if (heroi.xp >= 8001 && heroi.xp <= 9000) {
        nivelTeste = "Ascendente";
    } else if (heroi.xp >= 9001 && heroi.xp <= 10000) {
        nivelTeste = "Imortal";
    } else {
        nivelTeste = "Radiante";
    }

    console.log(`O Herói de nome **${heroi.nome}** (XP: ${heroi.xp}) está no nível de **${nivelTeste}**`);
}
