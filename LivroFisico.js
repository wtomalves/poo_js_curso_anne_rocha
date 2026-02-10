import { Livro } from "./Livro.js";

export class LivroFisico extends Livro {
  constructor(titulo, autor, resumo) {
    super(titulo, autor, resumo);
  }

  mostrarResumo() {
    console.log(
      `Livro Físico: ${this.getTitulo()} | Autor: ${this.getAutor().getNome()} | Resumo: ${this.resumo}`
    );
  }
}
