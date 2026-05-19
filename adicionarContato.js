let contatos = require("./contatos");
let emailUsedByDifferentUser = require("./emailAlreadyInUse");

function adicionarContato(contato) {
  contato.id = contatos.length + 1;

  let isEmailInUse = emailUsedByDifferentUser(contato.email, contato.id);

  if (!isEmailInUse) {
    contatos.push(contato);
    return true;
  } else {
    console.log("Email já cadastrado!");
    return false;
  }
}

module.exports = adicionarContato;
