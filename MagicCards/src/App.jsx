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
    <div style={{ textAlign: 'center', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>MTG Card Aleatorio</h1>
      
      <div style={{ minHeight: '500px', margin: '20px 0' }}>
        {loading ? (
          <p>Conjurando feitiço...</p>
        ) : (
          card && (
            <div>
              <h2>{card.name}</h2>
              <img 
                src={card.image_uris?.normal || 'https://placehold.co/480x680?text=Imagem+indisponível'} 
                alt={card.name}
                style={{ borderRadius: '4.75%', boxShadow: '0 10px 20px rgba(0,0,0,0.5)', maxWidth: '300px' }}
              />
              <p><em>{card.type_line}</em></p>
              <p>Raridade: <strong>{card.rarity.toUpperCase()}</strong></p>
            </div>
          )
        )}
      </div>

      <button 
        onClick={fetchCardAleatorio}
        style={{
          padding: '12px 24px',
          fontSize: '16px',
          backgroundColor: '#222',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}
      >
        Gerar Nova Carta
      </button>
    </div>
  )
}

export default App