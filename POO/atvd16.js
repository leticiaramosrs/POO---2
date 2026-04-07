//Atividade 16
//Crie uma classe Produto com controle de estoque. Implemente métodos de venda e reposição.
//Dica: Sempre valide se há estoque suficiente antes de vender.

class Produto {
    constructor(nome, preco, estoque = 0) {
      this.nome = nome;
      this.preco = preco;
      this.estoque = estoque;
    }
  
    vender(quantidade) {
      if (quantidade <= 0) {
        console.log("Quantidade inválida.");
        return;
      }
  
      if (quantidade > this.estoque) {
        console.log("Estoque insuficiente.");
        return;
      }
  
      this.estoque -= quantidade;
      console.log(`Venda de ${quantidade} unidade(s) de ${this.nome} realizada.`);
    }
  
    repor(quantidade) {
      if (quantidade <= 0) {
        console.log("Quantidade inválida.");
        return;
      }
  
      this.estoque += quantidade;
      console.log(`Reposição de ${quantidade} unidade(s) de ${this.nome} realizada.`);
    }
  
    verEstoque() {
      return this.estoque;
    }
  }
  
  const produto = new Produto("Notebook", 3000, 5);
  
  produto.vender(2);
  console.log("Estoque atual:", produto.verEstoque()); // 3
  
  produto.vender(10); // Estoque insuficiente
  
  produto.repor(4);
  console.log("Estoque final:", produto.verEstoque()); // 7