import meia from '../src/assets/meia.jpg';
import tenis from '../src/assets/tenis.webp';
import './App.css';
import CardProduto from './CardProduto';

function App() {

  const produtos = [
    {
      id: 1,
      nome: "Tênis",
      imagem: tenis,
      preco: 299.90
    },
    {
      id: 2,
      nome: "Meia",
      imagem: meia,
      preco: 29.90
    }
  ]

  return (
    <div className="App">
      <header className="App-header">
        {
          produtos.map((produto) => (
            <CardProduto key={produto.id} produto={produto}/>
          ))
        }
      </header>
    </div>
  );
}

export default App;
