let contatos = require("./contatos");

function listarContatos() {
  for (let i = 0; i < contatos.length; i++) {
    const contato = contatos[i];
    console.log(
      `ID: ${contato.id}, Nome: ${contato.nome}, Email: ${contato.email}`
    );
    console.log("Telefones: ");

    const listaTelefones = contato.telefones || [];
    for (let j = 0; j < listaTelefones.length; j++) {
      console.log(`  ${j + 1}. ${listaTelefones[j]}`);
    }
    console.log("");
  }
}

module.exports = listarContatos;
