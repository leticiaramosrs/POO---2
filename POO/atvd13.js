//Atividade 13
//Crie uma classe Carrinho que armazene produtos com nome, preço e quantidade. 
//Implemente métodos para adicionar, remover e calcular total.
//Dica: Utilize arrays e o método reduce para somar os valores.

class Carrinho {
    constructor() {
      this.produtos = [];
    }
  
    adicionar(nome, preco, quantidade) {
      this.produtos.push({ nome, preco, quantidade });
    }
  
    // Remover produto pelo nome
    remover(nome) {
      this.produtos = this.produtos.filter(produto => produto.nome !== nome);
    }
  
    // Calcular total
    calcularTotal() {
      return this.produtos.reduce((total, produto) => {
        return total + (produto.preco * produto.quantidade);
      }, 0);
    }
  }
  
  const carrinho = new Carrinho();
  
  carrinho.adicionar("Camiseta", 50, 2);
  carrinho.adicionar("Calça", 100, 1);
  
  console.log("Total:", carrinho.calcularTotal()); 
  
  carrinho.remover("Camiseta");
  
  console.log("Total após remover:", carrinho.calcularTotal()); 