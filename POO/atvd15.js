//Atividade 15
//Crie uma classe Conta com transferência entre contas e validação de saldo.
//Dica: Pense na lógica de retirada e depósito ao mesmo tempo.

class Conta {
    constructor(titular, saldo = 0) {
      this.titular = titular;
      this.saldo = saldo;
    }
  
    depositar(valor) {
      if (valor > 0) {
        this.saldo += valor;
        console.log(`Depósito de R$${valor} realizado.`);
      } else {
        console.log("Valor inválido para depósito.");
      }
    }
  
    sacar(valor) {
      if (valor > this.saldo) {
        console.log("Saldo insuficiente.");
        return false;
      }
      
      this.saldo -= valor;
      console.log(`Saque de R$${valor} realizado.`);
      return true;
    }
  
    transferir(valor, contaDestino) {
      if (this.sacar(valor)) {
        contaDestino.depositar(valor);
        console.log(`Transferência de R$${valor} realizada para ${contaDestino.titular}.`);
      } else {
        console.log("Transferência não realizada.");
      }
    }
  
    verSaldo() {
      return this.saldo.toFixed(2);
    }
  }
  
  const conta1 = new Conta("João", 500);
  const conta2 = new Conta("Maria", 300);
  
  conta1.transferir(200, conta2);
  
  console.log("Saldo João:", conta1.verSaldo()); // 300.00
  console.log("Saldo Maria:", conta2.verSaldo()); // 500.00