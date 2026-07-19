function calculateRanked(qtdVitorias, qtdDerrotas) {
    return qtdVitorias - qtdDerrotas;
}

const vitorias = 200;
const derrotas = 8;
let heroLevel = '';
const saldoVitorias = calculateRanked(vitorias, derrotas);

if (vitorias <= 10) {
    heroLevel = 'Ferro';
} else if (vitorias <= 20) {
    heroLevel = 'Bronze';
} else if (vitorias <= 50) {
    heroLevel = 'Prata';
} else if (vitorias <= 80) {
    heroLevel = 'Ouro';
} else if (vitorias <= 90) {
    heroLevel = 'Diamante';
} else if (vitorias <= 100) {
    heroLevel = 'Lendário';
} else {
    heroLevel = 'imortal';
}

console.log(`O Herói tem saldo de ${saldoVitorias} e está no nível ${heroLevel}`)
