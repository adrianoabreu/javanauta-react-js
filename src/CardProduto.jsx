import './CardProduto.css';

function CardSaudacao({produto}) {

    return (
        <>
            <img src={produto.imagem} className="App-logo" alt="logo" />
            <p>{produto.nome}</p>
            <p>R$ {produto.preco.toFixed(2)}</p>
        </>
    )
}

export default CardSaudacao;