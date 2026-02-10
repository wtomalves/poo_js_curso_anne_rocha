import { Pessoa } from "./Pessoa.js";

export class Professor extends Pessoa {
  constructor(nome, cpf, email) {
    super(nome, cpf, email);
    this.turmas = [];
  }

  adicionaTurma(turma) {
    this.turmas.push(turma);
  }

  cargaHoraria() {
   let total = 0;
   for (let i = 0; i < this.turmas.length; i++) {
       total = total + this.turmas[i].getCargaHoraria();
   }

   return total;

  }
}
