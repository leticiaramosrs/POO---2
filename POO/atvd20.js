//Atividade 20
//Desenvolva um sistema de pedidos com cliente, produtos e cálculo de total com desconto.
//Dica: Utilize composição de objetos e condicional para aplicar desconto.

class Produto {
    constructor(nome, preco) {
      this.nome = nome;
      this.preco = preco;
    }
  }
  
  class Cliente {
    constructor(nome) {
      this.nome = nome;
    }
  }
  
  class Pedido {
    constructor(cliente) {
      this.cliente = cliente;
      this.itens = []; 
    }
  

    adicionarProduto(produto, quantidade = 1) {
      this.itens.push({ produto, quantidade });
    }
  
 
    calcularTotal() {
    
      let total = this.itens.reduce((soma, item) => {
        return soma + item.produto.preco * item.quantidade;
      }, 0);
  
     
      if (total > 500) {
        total *= 0.9; 
      }
  
      return total.toFixed(2); 
    }
  }
  
  // Exemplo de uso:
  const cliente1 = new Cliente("João");
  const pedido1 = new Pedido(cliente1);
  
  const produto1 = new Produto("Notebook", 1500);
  const produto2 = new Produto("Mouse", 50);
  const produto3 = new Produto("Camiseta", 80);
  
  pedido1.adicionarProduto(produto1, 1);
  pedido1.adicionarProduto(produto2, 2);
  pedido1.adicionarProduto(produto3, 3);
  
  console.log(`Cliente: ${pedido1.cliente.nome}`);
  console.log("Total do pedido com desconto (se aplicável): R$", pedido1.calcularTotal());