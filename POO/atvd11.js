//Crie uma classe Retangulo com largura e altura. Implemente métodos para calcular área e perímetro.
//Dica: Utilize fórmulas matemáticas básicas e crie métodos separados para cada cálculo.

class Retangulo {
    constructor(largura, altura) {
      this.largura = largura;
      this.altura = altura;
    }
  
    calcularArea() {
      return this.largura * this.altura;
    }
  
    calcularPerimetro() {
      return 2 * (this.largura + this.altura);
    }
  }
  
  const meuRetangulo = new Retangulo(5, 3);
  
  console.log("Área:", meuRetangulo.calcularArea()); 
  console.log("Perímetro:", meuRetangulo.calcularPerimetro()); 