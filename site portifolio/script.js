let todosProdutos = [];

async function carregarProdutos() {
    const resposta = await fetch('produtos.json');
    const dados = await resposta.json();
    todosProdutos = dados.produtos;
    renderizarProdutos(todosProdutos);
}

function renderizarProdutos(produtos) {
    const container = document.getElementById('grid-produtos');
    container.innerHTML = '';

    produtos.forEach(produto => {
        const card = document.createElement('div');
        card.classList.add('card');


    const botoesSabor = produto.variacoes.map((variacao, index) => 
        `<button class="botao-sabor ${index === 0 ? 'ativo' : ''}" data-index="${index}">${variacao.sabor}</button>`
    ).join('');

card.innerHTML = `
    <div class="card-imagem"><span>foto do produto</span></div>
    <h3>${produto.nome}</h3>
    <div class="sabores">${botoesSabor}</div>
    <p class="descricao-variacao">${produto.variacoes[0].descricao}</p>
    <p>R$ ${produto.precoBase}</p>
`;
        container.appendChild(card);
    });
}

carregarProdutos();

document.querySelectorAll('[data-categoria]').forEach(botao => {
    botao.addEventListener('click', () => {
        const categoria = botao.dataset.categoria;

        if (categoria === 'todos') {
            renderizarProdutos(todosProdutos);
        } else {
            const filtrados = todosProdutos.filter(produto => 
                produto.categorias.includes(categoria)
            );
            renderizarProdutos(filtrados);
        }
    });
});