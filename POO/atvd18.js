//Atividade 18
//Crie uma classe Forma e implemente subclasses com diferentes cálculos de área.
//Dica: Cada classe deve ter sua própria implementação do método calcularArea.

class Forma {
    calcularArea() {
      return 0; 
    }
  }
  

  class Retangulo extends Forma {
    constructor(largura, altura) {
      super();
      this.largura = largura;
      this.altura = altura;
    }
  
    calcularArea() {
      return this.largura * this.altura;
    }
  }
  
  class Circulo extends Forma {
    constructor(raio) {
      super();
      this.raio = raio;
    }
  
    calcularArea() {
      return Math.PI * this.raio * this.raio;
    }
  }
  
  class Triangulo extends Forma {
    constructor(base, altura) {
      super();
      this.base = base;
      this.altura = altura;
    }
  
    calcularArea() {
      return (this.base * this.altura) / 2;
    }
  }
  
  const ret = new Retangulo(5, 3);
  const circ = new Circulo(2);
  const tri = new Triangulo(4, 6);
  
  console.log("Área Retângulo:", ret.calcularArea());
  console.log("Área Círculo:", circ.calcularArea().toFixed(2));
  console.log("Área Triângulo:", tri.calcularArea());