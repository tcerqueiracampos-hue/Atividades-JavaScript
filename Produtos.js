let produtos = [
    { nome: "Notebook", preco: 2500 },
    { nome: "Mouse", preco: 80 },
    { nome: "Teclado", preco: 150 },
    { nome: "Monitor", preco: 900 },
    { nome: "Cabo USB", preco: 30 }
];

let resultadoDados = produtos
.filter(function (produto) {
    return produto.preco > 100;
})
.map(function(produto){
    return{
        nome:produto.nome,
        preco:produto.preco * 0.90
    };
});

console.log(resultadoDados);

let totalEstoque = produtos
.filter(function(produto){
    return produto.preco >100;
})
.reduce(function(acumulador, produto){
    return acumulador + produto.preco;
}, 0);

console.log(totalEstoque);

let MaisCaro = produtos
.reduce(function(acumulador, produto){
   
    if (produto.preco > acumulador) {
        return produto.preco;
    } else{
        return acumulador;
    }
}, 0);

console.log(MaisCaro);