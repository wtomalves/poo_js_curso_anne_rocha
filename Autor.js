import { Pessoa } from "./Pessoa.js";

export class Autor extends Pessoa {
  constructor(nome, cpf, email) {
    super(nome, cpf, email);
  }
}
