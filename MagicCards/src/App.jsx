import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [card, setCard] = useState(null)
  const [loading, setLoading] = useState(true)

  // Função para buscar uma carta aleatória
  const fetchCardAleatorio = async () => {
    setLoading(true)
    try {
      const response = await fetch('https://api.scryfall.com/cards/random')
      if (!response.ok) {
        throw new Error(`Erro na API: ${response.status}`)
      }
      const data = await response.json()
      setCard(data)
    } catch (error) {
      console.error("Erro ao buscar a carta:", error)
      setCard(null) // Limpa o estado em caso de erro para evitar erros de renderização
    } finally {
      setLoading(false)
    }
  }

  // Busca uma carta assim que o app carregar
  useEffect(() => {
    fetchCardAleatorio()
  }, [])

  return (
    <div className="app-container">
      <h1>MTG Card Aleatorio</h1>
      
      <div className="card-display-area">
        {loading ? (
          <p>Conjurando feitiço...</p>
        ) : (
          card && (
            <div className="card-details">
              <h2>{card.name}</h2>
              <img 
                src={card.image_uris?.normal || 'https://placehold.co/480x680?text=Imagem+indisponível'} 
                alt={card.name}
                className="card-image"
              />
              <p className="card-type"><em>{card.type_line}</em></p>
              <p className="card-rarity">Raridade: <strong>{card.rarity.toUpperCase()}</strong></p>
            </div>
          )
        )}
      </div>

      <button onClick={fetchCardAleatorio} className="generate-button">
        Gerar Nova Carta
      </button>
    </div>
  )
}

export default App