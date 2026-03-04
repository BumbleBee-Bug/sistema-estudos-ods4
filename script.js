function adicionarTarefa() {
    const input = document.getElementById('tarefaInput');
    const lista = document.getElementById('listaTarefas');

    if (input.value !== "") {
        const novaTarefa = document.createElement('li');
        novaTarefa.innerHTML = `${input.value} <button onclick="this.parentElement.remove()">❌</button>`;
        lista.appendChild(novaTarefa);
        input.value = ""; // Limpa o campo após adicionar
    } else {
        alert("Digite uma tarefa primeiro!");
    }
}