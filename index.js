// Importa a função criarItemDaLista do arquivo especificado
import { CriarItemDaLista } from "./scripts/CriarItemDaLista.js";
import verificarListaVazia from "./scripts/verificarListaVazia.js"; 
// Importa a função verificarListaVazia do arquivo especificado
// import verificarListaVazia from "./scripts/verificarListaVazia.js";

// Seleciona o input onde o usuário digita o item
const inputItem = document.getElementById("input-item");
// Seleciona a lista de compras (ul ou ol)
const listaDeCompras = document.getElementById("lista-de-compras");
// Seleciona o botão de adicionar item
const botaoAdicionar = document.getElementById("adicionar-item");
botaoAdicionar.style.cursor = "pointer"; 
// Adiciona um ouvinte de evento de clique ao botão de adicionar
botaoAdicionar.addEventListener("click", (evento) => {
    // Previne o comportamento padrão do formulário (recarregar a página)
    evento.preventDefault();
    // Cria um novo item da lista usando a função importada
    const itemDaLista = CriarItemDaLista();
    // Verifica se a função retornou um item válido antes de adicioná-lo à lista
    if (itemDaLista) {
        // Adiciona o novo item à lista de compras
        listaDeCompras.appendChild(itemDaLista);
        // Verifica se a lista está vazia e atualiza a interface se necessário
        // verificarListaVazia(listaDeCompras);
    }
    // Limpa o campo de input após adicionar o item
    verificarListaVazia(listaDeCompras);
    inputItem.value = "";
});

verificarListaVazia(listaDeCompras);
// Faz uma verificação inicial se a lista está vazia ao carregar a página
// verificarListaVazia(listaDeCompras);
