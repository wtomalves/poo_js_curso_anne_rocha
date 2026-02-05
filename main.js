import { Turma } from "./Turma.js";

const turma1 = new Turma("Lógica de Programação", 60);
const turma2 = new Turma("Estruturas de Dados", 80);

console.log(turma1.dadosDaTurma());
console.log(turma1.getCargaHoraria());

console.log(turma2.dadosDaTurma());
console.log(turma2.getCargaHoraria());