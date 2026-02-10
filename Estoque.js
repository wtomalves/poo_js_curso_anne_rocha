export class Estoque {
  constructor() {
    this.produtos = [];
  }

  adicionarProduto(produto, quantidade) {
    for (let i = 0; i < this.produtos.length; i++) {
      if (this.produtos[i].produto.getNome() === produto.getNome()) {
        this.produtos[i].quantidade = this.produtos[i].quantidade + quantidade;
        return;
      }
    }
    
    this.produtos.push({ produto: produto, quantidade: quantidade });
  }

  getEstoque() {
    return this.produtos;
  }

  quantidadeProdutoEstoque(produto) {
    for (let i = 0; i < this.produtos.length; i++) {
      if (this.produtos[i].produto.getNome() === produto.getNome()) {
        return this.produtos[i].quantidade;
      }
    }
    return 0;
  }
}
