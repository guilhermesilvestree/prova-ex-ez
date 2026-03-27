let nomes = []

function adicionarNome() {
    const nomeInput = document.getElementById('nome').value
    const listaDiv = document.getElementById('listaItem')

    nomes.push(nomeInput)

    console.log(nomes)

    const item = document.createElement("li")
    item.innerHTML = nomeInput
    listaDiv.appendChild(item)


}

function limparLista() {
    const listaDiv = document.getElementById('listaItem')

    listaDiv.innerHTML = ""
}