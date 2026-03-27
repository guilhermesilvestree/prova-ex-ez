
function gerarResultado() {
    let notaAluno = Number(document.getElementById('notaAluno').value)
    console.log(`Nota: ${notaAluno}`)

    if (notaAluno >= 7) {
        console.log("Aluno Aprovado!")
    } else if (notaAluno >= 5) {
        console.log("Aluno de Recuperação!")
    } else if (notaAluno < 5) {
        console.log("Aluno de Reprovado!")
    }
}