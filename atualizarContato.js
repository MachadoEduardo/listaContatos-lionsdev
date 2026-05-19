let contatos = require("./contatos");
const emailUsedByDifferentUser = require("./emailAlreadyInUse");

function atualizarContato(id, novoContato) {
  const index = contatos.findIndex((contato) => contato.id === id);

  if (index !== -1) {
    if (emailUsedByDifferentUser(novoContato.email, id)) {
      console.log(
        `\nErro: O e-mail "${novoContato.email}" já está sendo usado por outro usuário.`
      );
      return false;
    }

    contatos[index] = { id, ...novoContato };
    return true;
  } else {
    console.log("\nErro: Usuário não encontrado!");
    return false;
  }
}

module.exports = atualizarContato;
