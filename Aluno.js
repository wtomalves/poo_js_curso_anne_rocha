import { Pessoa } from "./Pessoa.js";

export class Aluno extends Pessoa {
  constructor(nome, cpf, email) {
    super(nome, cpf, email);
    this.turmas = [];
  }

  matricularTurma(turma) {
    this.turmas.push(turma);
  }

  consolidarTurma(turma, notas) {
    const media = (notas[0] + notas[1] + notas[2]) / 3;
    console.log("Disciplina: " + turma.nomeDisciplina + " | Média: " + media.toFixed(2));
  }
} 
