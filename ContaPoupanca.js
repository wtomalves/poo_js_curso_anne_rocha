import { ContaBancaria } from "./ContaBancaria.js";

export class ContaPoupanca extends ContaBancaria {
  constructor(titular, saldo) {
    super(titular, saldo);
  }

  saldoDaConta() {
    return this.saldo * 1.1;
  }
}
