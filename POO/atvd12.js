//Atividade 12
//Crie uma classe Usuario com nome e senha. Implemente um método de login que valide a senha.
//Dica: Compare a senha informada com a armazenada usando operadores de comparação.

class Usuario {
    constructor(nome, senha) {
      this.nome = nome;
      this.senha = senha;
    }
  
    login(senhaInformada) {
      if (senhaInformada === this.senha) {
        return "Login bem-sucedido!";
      } else {
        return "Senha incorreta!";
      }
    }
  }
  
  const usuario1 = new Usuario("Ana", "1234");
  
  console.log(usuario1.login("1234")); // Login bem-sucedido!
  console.log(usuario1.login("0000")); // Senha incorreta!