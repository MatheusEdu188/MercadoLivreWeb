const produtosLista =[
    {
        titulo: "Monitor Gamer Curvo 24”",
        preco: 1299,
        imagem: "assets/img/produtos/monitor.webp"
    },
    {
        titulo: "Teclado Mecânico e Mouse Gamer RGB",
        preco: 299,
        imagem: "assets/img/produtos/kitecladomouse.webp"
    },
    {
        titulo: "PC Gamer Completo",
        preco: 4999,
        imagem: "assets/img/produtos/pcgamer.webp"
    },
    {
        titulo: "Fonte de Alimentação 500W",
        preco: 199,
        imagem: "assets/img/produtos/fonte.webp"
    },
    {
        titulo: "Processador AMD Ryzen 5 5600X",
        preco: 1499,
        imagem: "assets/img/produtos/r5.webp"
    },
    {
        titulo: "Water Cooler RGB",
        preco: 399,
        imagem: "assets/img/produtos/watercooler.webp"
    }
]


const bodyOfertas = document.querySelector(".ofertas");



produtosLista.forEach((produto, index) => {
    const produtoElement = document.createElement("div");
    produtoElement.classList.add("produto");


    produtoElement.innerHTML = `
        <div class="div-img-produto" data-index="${index}">
            <img class="img-produto" src="${produto.imagem}" alt="${produto.titulo}">
        </div>
        <a class="titulo-produto" href="#">${produto.titulo}</a>
        <span class="preco">${produto.preco}</span>
        <span class="msg-frete">Frete Gratis Por Ser Sua Primeira Compra</span>
    `;

    bodyOfertas.appendChild(produtoElement);
});




const carrinhoBtn = document.getElementById("carrinho-btn");
const modal = document.getElementById("modal-carrinho");
const fecharModal = document.getElementById("fechar-carrinho");



carrinhoBtn.addEventListener("click", () => {
    modal.style.display = "block";
})





fecharModal.addEventListener("click", () => {
    modal.style.display = "none";
})



const carrinho = [
    {
        titulo: "Monitor Gamer Curvo 24”",
        preco: 1299,
        imagem: "assets/img/produtos/monitor.webp"
    }
]


function calcularTotal(){
    return carrinho.reduce((total, produto) => total + produto.preco, 0);
}


const valorTotal = document.getElementById("total");


document.addEventListener("click", (event) => {
    const elemento = event.target;
    const container = elemento.closest(".produto");

    if(!container) return;

    const imgProduto = container.querySelector(".div-img-produto")

    if(imgProduto){

        const index = imgProduto.dataset.index;
        console.log(index);

        carrinho.push(produtosLista[Number(index)]);

        
        
        adicionarCarrinho();


        
        
        

        
        
        
    }

})


const modalBody = document.querySelector(".modal-body")



function adicionarCarrinho(){
    modalBody.innerHTML = ""
    carrinho.forEach((produto, index) => {
        const div = document.createElement("div");
        div.classList.add("produto-carrinho")
        div.innerHTML = `
            <div class="item-carrinho" data-index="${index}">
                <img src="${produto.imagem}" alt="">
                <div class="info">
                <span class="titulo">${produto.titulo}</span>
                <span class="preco">${produto.preco}</span>
            </div>
                <button class="remover">Remover</button>
            </div>
        
        `
    
        modalBody.appendChild(div);
    
        
    
    })
    valorTotal.textContent = calcularTotal();
}



function removerItem(index){
    carrinho.splice(Number(index), 1);
    adicionarCarrinho();
}

modalBody.addEventListener("click", (event)=>{
    const remover = event.target.closest(".remover");

    if(!remover) return;

    const itemCarrinho = remover.closest(".item-carrinho");
    const index = itemCarrinho.dataset.index;


    removerItem(index)
    

    valorTotal.textContent = calcularTotal();

})

