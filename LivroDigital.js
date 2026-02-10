import { Livro } from "./Livro.js";

export class LivroDigital extends Livro {
  constructor(titulo, autor, resumo) {
    super(titulo, autor, resumo);
  }

  mostrarResumo() {
    console.log(
      `Livro Digital: ${this.getTitulo()} | Autor: ${this.getAutor().getNome()} | Resumo: ${this.resumo}`
    );
  }
}
