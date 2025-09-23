import { useState } from 'react';
import meia from '../src/assets/meia.jpg';
import tenis from '../src/assets/tenis.webp';
import './App.css';
import CardProduto from './CardProduto';
import Contador from './Contador';
import DigitacaoUsuario from './DigitacaoUsuario';

function App() {

  const [tema, setTema] = useState('light')

  const alterarTema = () => {
    setTema(() => tema === 'dark' ? 'light' : 'dark')
  }

  let produtos = [
    {
      id: 1,
      nome: "Tênis",
      imagem: tenis,
      preco: 299.90,
      disponivel: true
    },
    {
      id: 2,
      nome: "Meia",
      imagem: meia,
      preco: 29.90,
      disponivel: false
    }
  ]

  return (
    <div className="App">
      <header className={`App-header ${tema}`}>
        <DigitacaoUsuario/>
        {/* <Contador/> */}
        {
        //<button onClick={alterarTema}>Alterar</button>
        }
        {
          /*          produtos.map((produto) => {
                      if (produto.disponivel) {
                        return (
                          <CardProduto key={produto.id} produto={produto} />
                        )
                      }
                    })*/
          /*          produtos.map((produto) => (
                      produto.disponivel ? (
                        <CardProduto key={produto.id} produto={produto} />
                      ) : (<></>)
                    )) */

/*           produtos && produtos.map((produto) => (
            produto.disponivel && (
              <CardProduto key={produto.id} produto={produto} />
            )
          ))*/
        } 
      </header>
    </div>
  );
}

export default App;
