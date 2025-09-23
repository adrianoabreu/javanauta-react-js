import logo from './logo.svg';
import './App.css';
import CardSaudacao from './CardSaudacao';

function App() {

  const saudacao = "Olá"

  return (
    <div className="App">
      <header className="App-header">
        <CardSaudacao text={saudacao} logo={logo}/>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
