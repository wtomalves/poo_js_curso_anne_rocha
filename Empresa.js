export class Empresa {
  constructor(nome, estoque) {
    this.nome = nome;
    this.estoque = estoque; // objeto Estoque
  }

  exibirEstoque() {
    console.log("Empresa: " + this.nome);

    const lista = this.estoque.getEstoque();

    for (let i = 0; i < lista.length; i++) {
      const item = lista[i];

      console.log("Produto: " + item.produto.getNome() + " | Preço: " + item.produto.getPreco() +
          " | Quantidade: " +
          item.quantidade
      );
    }
  }
}
