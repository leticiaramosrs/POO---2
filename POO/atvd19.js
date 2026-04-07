//Atividade 19
//Crie um sistema de login com cadastro e validação, impedindo usuários duplicados.
//Dica: Verifique se o email já existe antes de cadastrar.

class SistemaLogin {
    constructor() {
      this.usuarios = [];
    }
  

    cadastrar(nome, email, senha) {
    
      const existe = this.usuarios.some(u => u.email === email);
      if (existe) {
        console.log("Erro: Usuário com este email já existe.");
        return false;
      }
  
      this.usuarios.push({ nome, email, senha });
      console.log(`Usuário ${nome} cadastrado com sucesso.`);
      return true;
    }
  
    login(email, senha) {
      const usuario = this.usuarios.find(u => u.email === email);
  
      if (!usuario) {
        console.log("Erro: Usuário não encontrado.");
        return false;
      }
  
      if (usuario.senha !== senha) {
        console.log("Erro: Senha incorreta.");
        return false;
      }
  
      console.log(`Login bem-sucedido. Bem-vindo(a), ${usuario.nome}!`);
      return true;
    }
  }
  const sistema = new SistemaLogin();
  
  sistema.cadastrar("Ana", "ana@email.com", "1234");
  sistema.cadastrar("João", "joao@email.com", "abcd");
  sistema.cadastrar("Ana2", "ana@email.com", "5678"); // Usuário duplicado
  
  sistema.login("ana@email.com", "1234"); // Sucesso
  sistema.login("joao@email.com", "123");  // Senha incorreta
  sistema.login("maria@email.com", "0000"); // Usuário não encontrado