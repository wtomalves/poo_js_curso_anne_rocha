export class CarrinhoDeCompras {
  constructor(estoque) {
    this.estoque = estoque;   
    this.itens = [];          
  }

  adicionarProduto(produto, quantidade) {
    const disponivel = this.estoque.quantidadeProdutoEstoque(produto);

    if (quantidade > disponivel) {
      console.log("Não tem essa quantidade em estoque.");
      return;
    }

    for (let i = 0; i < this.itens.length; i++) {
      if (this.itens[i].produto.getNome() === produto.getNome()) {
        this.itens[i].quantidade = this.itens[i].quantidade + quantidade;
        console.log("Produto adicionado ao carrinho: " + produto.getNome());
        return;
      }
    }

    this.itens.push({ produto: produto, quantidade: quantidade });
    console.log("Produto adicionado ao carrinho: " + produto.getNome());
  }

  totalCarrinho() {
    let total = 0;

    for (let i = 0; i < this.itens.length; i++) {
      const item = this.itens[i];
      total = total + (item.produto.getPreco() * item.quantidade);
    }

    return total;
  }
}