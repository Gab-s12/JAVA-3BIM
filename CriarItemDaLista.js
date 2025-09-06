import gerarDiaDaSemana from "./gerarDiaDaSemana.js";
import verificarListaVazia from "./verificarListaVazia.js";

export const inputItem = document.getElementById("input-item");
let contador = 0;

export function CriarItemDaLista() {
    if (inputItem.value.trim() === "") {
        alert("Por favor, insira um item!");
        return;
    }

    const itemDaLista = document.createElement("li");
    const containerItemDaLista = document.createElement("div");
    containerItemDaLista.classList.add("lista-item-container");

    // Texto do item
    const nomeItem = document.createElement("p");
    nomeItem.innerText = inputItem.value;

    // Checkbox
    const inputCheckBox = document.createElement("input");
    inputCheckBox.type = "checkbox";
    inputCheckBox.id = "checkbox-" + contador++;
    containerItemDaLista.appendChild(inputCheckBox);

    inputCheckBox.addEventListener("click", function () {
        nomeItem.style.textDecoration = inputCheckBox.checked ? "line-through" : "none";
    });

    
    const containerBotoes = document.createElement("div");
    containerBotoes.classList.add("container-botoes");

    // Botão Editar
    const botaoEditar = document.createElement("button");
    botaoEditar.classList.add("botao-editar");
    const iconeEditar = document.createElement("i");
    iconeEditar.className = "bi bi-pencil-square";
    botaoEditar.appendChild(iconeEditar);
    containerBotoes.appendChild(botaoEditar);

    botaoEditar.addEventListener("click", function () {
        const novoValor = prompt("Edite o item:", nomeItem.innerText);
        if (novoValor && novoValor.trim() !== "") {
            nomeItem.innerText = novoValor.trim();
        }
    });

    // Botão Excluir
    const botaoExcluir = document.createElement("button");
    botaoExcluir.classList.add("botao-excluir");
    const iconeExcluir = document.createElement("i");
    iconeExcluir.className = "bi bi-trash";
    botaoExcluir.appendChild(iconeExcluir);
    containerBotoes.appendChild(botaoExcluir);

    botaoExcluir.addEventListener("click", function () {
        const confirmacao = confirm("Deseja realmente excluir esse item?");
        if (confirmacao) {
            itemDaLista.remove();
            const lista = document.getElementById("lista-de-compras");
            verificarListaVazia(lista);
        }
    });


    containerItemDaLista.appendChild(nomeItem);
    containerItemDaLista.appendChild(containerBotoes);
    itemDaLista.appendChild(containerItemDaLista);

    const dataCompleta = gerarDiaDaSemana();
    const itemData = document.createElement("p");
    itemData.innerText = dataCompleta;
    itemData.classList.add("texto-data");
    itemDaLista.appendChild(itemData);

    return itemDaLista;
}
