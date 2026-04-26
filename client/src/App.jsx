import { useState } from 'react'
import './App.css'

export default function App() {
  const [contador, setContador] = useState(0);
  const [iniciado, setIniciado] = useState(false)

  function handleIniciar() {
    setIniciado(true)
    console.log('Vamos lá!')
  }

  function handleSubmit(e) {
  e.preventDefault()
  const senha = gerarSenha(form.tamanho, form.numeros, form.especiais)
  setSenhaGerada(senha)
}

  return (
    <div className="app">
      {!iniciado ? (
        <div className="tela-inicio">
          <h2>Gerador de Senhas</h2>
          <button className="btn-Base btn-iniciar" onClick={handleIniciar}>
            Iniciar
          </button>
        </div>
      ) : (
        <div className="tela-principal">
          <h2>Vamos lá!</h2>
          <div className="form-general">
            <label htmlFor="tamanho">Tamanho da senha:</label>
            <input type="number" id="tamanho" min="6" max="20" defaultValue="12" />
            <label htmlFor="numeros">Números:</label>
            <input type="number" id="numeros" min="0" max="10" defaultValue="2" />
            <label htmlFor="especiais">Caracteres especiais:</label>  
            <input type="number" id="especiais" min="0" max="10" defaultValue="2" />
          </div>

          <div className="print-password">

          </div>
          <button className="btn-Base btn-voltar" onClick={() => setIniciado(false)}>Voltar</button>
        </div>
      )}
    </div>
  )
}