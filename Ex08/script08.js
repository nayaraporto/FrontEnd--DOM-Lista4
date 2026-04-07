document.getElementById("btnAdicionar").addEventListener("click", function(){

    let item = document.getElementById("resultado").value;
    let criarItem = document.createElement("li");
    criarItem.textContent = item;
    document.getElementById("lista").appendChild(criarItem);

});