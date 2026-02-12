import { useState } from "react";
import { Zap } from "lucide-react";
import { Trophy } from "lucide-react";
import './App.css';
import logo from './assets/CDSolar.png';

function App() {

  const nomes = [
    "Adenilson José",
    "Antonio Leite",
    "Amilson Hungaro Martin",
    "Anderson Biffi",
    "Cesar Camera",
    "Daniel Douglas Ribeiro",
    "Distribuição Elo da Amizade",
  ];

  const [itemAleatorio, setItemAleatorio] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  function sortear() {
    const novoNome = nomes[Math.floor(Math.random() * nomes.length)]
    setItemAleatorio(novoNome)
    setOpenModal(true);
  }

  return (
    <div className="App">

      <div className="sorteio-container">
        <header className="header">
          <div className="logo">
            <img src={logo}
              style={{ width: '180px', height: 'auto', objectFit: 'cover' }}
              alt="descrição" />
          </div>
          <br />

          {/* <h2>Sorteio Especial</h2> */}
          <h1>Fotovoltaico 2030: novos rumos, novas competências</h1>
        </header>

        <div className="carousel-card">
          {nomes.map((nome, index) => (
            <div
              key={index}
              className={`nome-item ${nome === itemAleatorio ? "nome-destaque" : ""}`}
              style={{
                "--delay": `${index * 5}s`,
                "--posicao": `${index * 70}px`,
              }}
            >
              {nome}
            </div>
          ))}
        </div>

        <button className="btn-sortear" onClick={sortear} >
          <Zap size={22} />
          SORTEAR AGORA
        </button>

        {/* <button className="btn-gerenciar">
          <Settings size={18} />
          Gerenciar Participantes (20)
        </button> */}
      </div>

      {/* MODAL */}

      {openModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <i class="bi bi-trophy"></i>
            <Trophy size={42}
              style={{ color: "yellow" }} />
            <h1> Parabéns {itemAleatorio} </h1>
            <h3>Você ganhou uma mochila da BV!</h3>

            <button
              className="btn-fechar"
              onClick={() => setOpenModal(false)}
            >
              Fechar
            </button>
          </div>
        </div>
      )}

    </div >
  );
}

export default App;
