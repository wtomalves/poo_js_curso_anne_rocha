export class Pedido {
  constructor(cliente, empresa, carrinhoDeCompras, estoque) {
    this.cliente = cliente;
    this.empresa = empresa;
    this.carrinhoDeCompras = carrinhoDeCompras;
    this.estoque = estoque;
  }

  realizarPagamento() {
    const total = this.carrinhoDeCompras.totalCarrinho();
    const saldo = this.cliente.saldoBancario();

    if (saldo >= total) {
      return "Pagamento realizado com sucesso";
    } else {
      return "Pagamento não realizado";
    }
  }
}
