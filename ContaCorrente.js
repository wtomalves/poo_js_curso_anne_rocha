import { ContaBancaria } from "./ContaBancaria.js";

export class ContaCorrente extends ContaBancaria {
  constructor(titular, saldo) {
    super(titular, saldo);
  }

  saldoDaConta() {
    return this.saldo;
  }
}
