//Atividade 14
//Crie uma classe Funcionario e subclasses Desenvolvedor e Designer com diferentes cálculos de 
//salário final.
//Dica: Utilize herança e sobrescreva métodos para aplicar o polimorfismo.

class Funcionario {
    constructor(nome, salarioBase) {
      this.nome = nome;
      this.salarioBase = salarioBase;
    }
  
    calcularSalario() {
      return Number(this.salarioBase.toFixed(2));
    }
  }
  
  class Desenvolvedor extends Funcionario {
    calcularSalario() {
      const salario = this.salarioBase * 1.2; // +20%
      return Number(salario.toFixed(2));
    }
  }
  
  class Designer extends Funcionario {
    calcularSalario() {
      const salario = this.salarioBase * 1.1; // +10%
      return Number(salario.toFixed(2));
    }
  }
  
  
  const dev = new Desenvolvedor("Carlos", 3000);
  const designer = new Designer("Maria", 3000);
  
  console.log(`Salário Dev: ${dev.calcularSalario()}`);
  console.log(`Salário Designer: ${designer.calcularSalario()}`);