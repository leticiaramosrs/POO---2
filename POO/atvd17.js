//Atividade 17
//Crie uma classe Biblioteca que gerencie empréstimos de livros.
//Dica: Utilize uma propriedade para controlar disponibilidade.

class Biblioteca {
    constructor() {
      this.livros = [];
    }
  
    adicionarLivro(titulo) {
      this.livros.push({
        titulo: titulo,
        disponivel: true
      });
    }
  
    emprestarLivro(titulo) {
      const livro = this.livros.find(l => l.titulo === titulo);
  
      if (!livro) {
        console.log("Livro não encontrado.");
        return;
      }
  
      if (!livro.disponivel) {
        console.log("Livro já está emprestado.");
        return;
      }
  
      livro.disponivel = false;
      console.log(`Livro "${titulo}" emprestado com sucesso.`);
    }

    devolverLivro(titulo) {
      const livro = this.livros.find(l => l.titulo === titulo);
  
      if (!livro) {
        console.log("Livro não encontrado.");
        return;
      }
  
      livro.disponivel = true;
      console.log(`Livro "${titulo}" devolvido com sucesso.`);
    }
  
    listarLivros() {
      this.livros.forEach(livro => {
        console.log(
          `${livro.titulo} - ${livro.disponivel ? "Disponível" : "Emprestado"}`
        );
      });
    }
  }
  
  const biblioteca = new Biblioteca();
  
  biblioteca.adicionarLivro("Dom Casmurro");
  biblioteca.adicionarLivro("Harry Potter");
  
  biblioteca.emprestarLivro("Dom Casmurro");
  biblioteca.listarLivros();
  
  biblioteca.devolverLivro("Dom Casmurro");
  biblioteca.listarLivros();