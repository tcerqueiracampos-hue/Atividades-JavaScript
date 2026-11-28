let produtos = [
    { nome: "Notebook", preco: 2500, categoria: "informatica" },
    { nome: "Mouse", preco: 80, categoria: "informatica" },
    { nome: "Celular", preco: 3200, categoria: "eletronicos" },
    { nome: "Teclado", preco: 150, categoria: "informatica" },
    { nome: "Monitor", preco: 1200, categoria: "informatica" }
];

let totalInformatica = produtos
.filter(function(produto){
    return produto.categoria == "informatica";
})
.reduce(function(acumulador, produto){
    return acumulador + produto.preco
}, 0);

//console.log(totalInformatica);

let nomesProdutos = produtos
.filter(function(produto){
    return produto.preco > 100;
})
.map(function(produto){
    return produto.nome;
});

//console.log(nomesProdutos);

let totalProdutos = produtos
.filter(function(produto){
    return produto.preco > 100;
})
.map(function(produto){
    return produto.preco;
})
.reduce(function(acumulador, preco){
    return acumulador + preco;
}, 0);

console.log(totalProdutos);