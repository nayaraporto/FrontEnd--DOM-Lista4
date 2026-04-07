function removerItem() {
    let lista = document.getElementById("lista");

    if (lista.lastElementChild) {
        lista.removeChild(lista.lastElementChild);
    }
}