/* COPIE E COLE ESTE ENUNCIADO NO VSCODE! (arquivo .js)
Prova prática de recuperação do nivelamento (AV1) + prova (AV2).
Pode consultar o seu GitHub ou o do professor: https://github.com/profpatrickoli
Cópia de outros colegas ou uso de outros sites na internet (Google, IA, etc) = zero na recuperação! */

let meuNome = "Samuel Koritar";
let minhaAltura = 1.74;
let minhaSerie = "3º Ano";
let minhaTurma = "B";

console.log("Olá, meu nome é " + meuNome + ", tenho " + minhaAltura + "m, sou da série " + minhaSerie + " e turma " + minhaTurma);

const meusEsportes = ["Basquete", "Vôlei", "Natação"];

const alturaProfessor = 1.73;

if (minhaAltura > alturaProfessor) {
    console.log("Você é mais alto que o professor Patrick");
} else {
    console.log("Você não é mais alto que o professor Patrick");
}

function mostrarEsportes() {
    for (let i = 0; i < meusEsportes.length; i++) {
        console.log("Esporte: " + meusEsportes[i]);
    }
}
mostrarEsportes();

if (meusEsportes.includes("Natação")) {
    console.log("O esporte natação existe na lista.");
} else {
    console.log("Natação não encontrada.");
}

console.log("Contagem de 0 até -10:");
for (let i = 0; i >= -10; i--) {
    console.log(i);
}

console.log("Contagem multiplicando por 2:");
for (let j = 1; j <= 128; j *= 2) {
    console.log(j);
}