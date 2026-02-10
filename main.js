import { Turma } from "./Turma.js";
import { Professor } from "./Professor.js";
import { Aluno } from "./Aluno.js";
import { Autor } from "./Autor.js";
import { LivroFisico } from "./LivroFisico.js";
import { LivroDigital } from "./LivroDigital.js";
import { Produto } from "./Produto.js";
import { Estoque } from "./Estoque.js";
import { CarrinhoDeCompras } from "./CarrinhoDeCompras.js";
import { Pessoa } from "./Pessoa.js";
import { ContaCorrente } from "./ContaCorrente.js";
import { ContaPoupanca } from "./ContaPoupanca.js";
import { Empresa } from "./Empresa.js";
import { Cliente } from "./Cliente.js";
import { Pedido } from "./Pedido.js";

console.log("*********************************** Teste 1. Classe: TURMA ***************************************")
console.log("**************************************************************************************************")


const nomeDisciplina = "Lógica de Programação";
const cargaHoraria = 60;

const turma1 = new Turma(nomeDisciplina, cargaHoraria);

console.log(turma1.dadosDaTurma());
console.log("Carga horária: " + turma1.getCargaHoraria());

console.log("********************************************** FIM ***********************************************")
console.log("**************************************************************************************************")
console.log(); 



console.log("*********************** Teste 2. Herança: classes Pessoa, Professor e Aluno **********************")
console.log("**************************************************************************************************")

console.log("TESTE CLASSE PROFESSOR")
const turmaLogica = new Turma("Lógica de Programação", 60);
const turmaPoo = new Turma("POO", 80);

const professor1 = new Professor("Carlos", "111.111.111-11", "carlos@escola.com");

professor1.adicionaTurma(turmaLogica);
professor1.adicionaTurma(turmaPoo);

console.log("Professor: " + professor1.getNome());
console.log("CPF: " + professor1.getCpf());
console.log("Email: " + professor1.getEmail());
console.log("Carga horária total: " + professor1.cargaHoraria() + "h");


console.log("\n\nTESTE CLASSE ALUNO")
const aluno1 = new Aluno("Ana", "222.222.222-22", "ana@escola.com");
console.log("Aluno: " + aluno1.getNome());
console.log("CPF: " + aluno1.getCpf());
console.log("Email: " + aluno1.getEmail());
const turmaLogica2 = new Turma("Lógica de Programação", 60);
aluno1.matricularTurma(turmaLogica2);
aluno1.consolidarTurma(turmaLogica2, [8, 7, 9])

console.log("********************************************** FIM ***********************************************")
console.log("**************************************************************************************************")
console.log(); 




console.log("************************************** Teste 3. Polimorfismo   ***********************************")
console.log("**************************************************************************************************")

console.log("TESTE LIVRO FÍSICO")
const autor1 = new Autor("Robert Martin", "333.333.333-33", "autor@livros.com");
const livro1 = new LivroFisico("Clean Code (Físico)", autor1, "Boas práticas para escrever código limpo.");
livro1.mostrarResumo();

console.log("\n\nTESTE LIVRO DIGITAL")
const autor2 = new Autor("Martin Fowler", "444.444.444-44", "fowler@livros.com");
const livro2 = new LivroDigital("Refactoring (Digital)", autor2, "Técnicas para melhorar o código sem mudar o comportamento.");
livro2.mostrarResumo();
console.log("********************************************** FIM ***********************************************")
console.log("**************************************************************************************************")
console.log(); 




console.log("*********************** Teste 4. Classe Produto **********************")
console.log("**************************************************************************************************")

const estoque = new Estoque();
const produto1 = new Produto("Livro Digital", 40);
const produto2 = new Produto("Livro Físico", 90);

estoque.adicionarProduto(produto1, 10);
estoque.adicionarProduto(produto2, 5);
estoque.adicionarProduto(produto2, 2);


const lista = estoque.getEstoque();

for (let i = 0; i < lista.length; i++) {
  console.log("Produto: " + lista[i].produto.getNome() + " | Preço: " + lista[i].produto.getPreco() +
      " | Quantidade: " + lista[i].quantidade
  );
}

console.log("Toal de Livro Digital:", estoque.quantidadeProdutoEstoque(produto1));
console.log("Total de Livro Físico:", estoque.quantidadeProdutoEstoque(produto2));


console.log("********************************************** FIM ***********************************************")
console.log("**************************************************************************************************")
console.log(); 




console.log("******************************* Teste 5. Classe CarrinhoDeCompras ********************************")
console.log("**************************************************************************************************")



estoque.adicionarProduto(produto1, 10);
estoque.adicionarProduto(produto2, 7);

const carrinho = new CarrinhoDeCompras(estoque);
carrinho.adicionarProduto(produto1, 2);
carrinho.adicionarProduto(produto2, 20);
carrinho.adicionarProduto(produto2, 1);  

console.log("Total do carrinho R$" + Number(carrinho.totalCarrinho()).toFixed(2));


console.log("********************************************** FIM ***********************************************")
console.log("**************************************************************************************************")
console.log(); 



console.log("******* Teste 6. Polimorfismo das classes ContaBancaria e ContaCorrente e ContaPoupanca **********")
console.log("**************************************************************************************************")

console.log("Conta Corrente");
const titular = new Pessoa("Tom", "444.444.444-44", "tomalves19892gmail.com");
const contaCorrente = new ContaCorrente(titular, 1000);
console.log("Titular: " + contaCorrente.getTitular());
console.log("Saldo: " + contaCorrente.saldoDaConta());


console.log("\n\nConta Poupança");
const contaPoupanca = new ContaPoupanca(titular, 2000);
console.log("Titular: " + contaPoupanca.getTitular());
console.log("Saldo com juros: " + contaPoupanca.saldoDaConta());


console.log("********************************************** FIM ***********************************************")
console.log("**************************************************************************************************")
console.log(); 



console.log("*********************** Teste 6 Classe Empresa.  **********************")
console.log("**************************************************************************************************")

const estoqueEmpresa = new Estoque();

const p1 = new Produto("Livro Digital", 40);
const p2 = new Produto("Livro Físico", 90);

estoqueEmpresa.adicionarProduto(p1, 10);
estoqueEmpresa.adicionarProduto(p2, 7);

const empresa = new Empresa("Biblioteca Jd Casa Branca", estoqueEmpresa);
empresa.exibirEstoque();

console.log("********************************************** FIM ***********************************************")
console.log("**************************************************************************************************")




console.log("*********************** Teste 7   **********************")
console.log("**************************************************************************************************")

const estoqueTeste = new Estoque();
const prod1 = new Produto("Livro Digital", 40);
const prod2 = new Produto("Livro Físico", 90);

estoqueTeste.adicionarProduto(prod1, 10);
estoqueTeste.adicionarProduto(prod2, 7);

const empresaTeste = new Empresa("Livraria do Gatil", estoqueTeste);

const carrinhoTeste = new CarrinhoDeCompras(estoqueTeste);
carrinhoTeste.adicionarProduto(prod1, 2); 
carrinhoTeste.adicionarProduto(prod2, 1); 

const pessoaCliente = new Pessoa("Anne Rocha", "555.555.555-55", "ana@email.com");
const contaCliente = new ContaCorrente(pessoaCliente, 1000000); 
const cliente = new Cliente(pessoaCliente, contaCliente);

const pedido = new Pedido(cliente, empresaTeste, carrinhoTeste, estoqueTeste);

console.log("Total do carrinho: " + carrinhoTeste.totalCarrinho());
console.log("Saldo do cliente: " + Number(cliente.saldoBancario()).toFixed(2));
console.log("Resultado: " + pedido.realizarPagamento());

console.log("********************************************** FIM ***********************************************")
console.log("**************************************************************************************************")
