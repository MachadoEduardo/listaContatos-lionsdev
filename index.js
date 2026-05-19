const prompt = require("prompt-sync")();
const listarContatos = require("./listarContatos");
const adicionarContato = require("./adicionarContato");
const atualizarContato = require("./atualizarContato");
const removerContato = require("./removerContato");

function mainMenu() {
  console.log(`
    1. Listar contatos
    2. Adicionar contato
    3. Atualizar contato
    4. Remover contato
    5. Sair
  `);

  const opcao = prompt("Escolha uma opção: ");

  switch (opcao) {
    case "1":
      listarContatos();
      mainMenu();
      break;

    case "2":
      const nome = prompt("Nome: ");
      const email = prompt("Email: ");

      let telefones = [];
      let telefone;
      while ((telefone = prompt("Telefone (envie em branco para parar): "))) {
        telefones.push(telefone);
      }

      const resultadoAdicionar = adicionarContato({ nome, telefones, email });
      if (resultadoAdicionar) {
        console.log("Contato adicionado com sucesso!");
      }
      mainMenu();
      break;

    case "3":
      const idAtualizar = parseInt(prompt("ID do contato a atualizar: "));
      const novoNome = prompt("Novo nome: ");
      const novoEmail = prompt("Novo email: ");

      let novosTelefones = [];
      let novoTelefone;
      while (
        (novoTelefone = prompt("Novo telefone (envie em branco para parar): "))
      ) {
        novosTelefones.push(novoTelefone);
      }

      const sucesso = atualizarContato(idAtualizar, {
        nome: novoNome,
        email: novoEmail,
        telefones: novosTelefones,
      });

      if (sucesso) {
        console.log("Contato atualizado com sucesso!");
      }

      mainMenu();
      break;

    case "4":
      const idRemover = parseInt(prompt("ID do contato a remover: "));
      removerContato(idRemover);
      console.log("Contato removido com sucesso!");
      mainMenu();
      break;

    case "5":
      break;

    default:
      console.log("Opção inválida!");
      mainMenu();
  }
}

mainMenu();
