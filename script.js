
function adicionarTarefa() {
    let texto = document.getElementById("campoTarefa").value;
    if (texto !== "") {
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        let novoItem = document.createElement("li");
        let texto_node = document.createTextNode(texto);
        novoItem.appendChild(texto_node);
        novoItem.appendChild(checkbox);
        document.getElementById("listaTarefas").appendChild(novoItem);
        document.getElementById("campoTarefa").value = "";
    }
}

