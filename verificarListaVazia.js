const mensagemListaVazia = document.querySelector(".mensagem-lista-vazia");
function verificarListaVazia(listaDeCompras){
    //Seleciona todos os elementos <li> da lista de compra e retorna um array (lista)
    const itensDaLista = listaDeCompras.querySelectorAll("li"); //selecionar todos os Li 
    //se não houver nenhuma <li> na lsita (lista vazia) 
    if (itensDaLista.length === 0){ //tamanho da lista === a 0 - mensagem lista vazia 
        mensagemListaVazia.style.display ="block"; //exibir ou bloquear 
    }else{
        //"none" Esconde a mensagem 
        mensagemListaVazia.style.display ="none";
    }
}
//exporta a função para ser usada em outro arquivo js 
export default verificarListaVazia; 

