import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])

  useEffect(() => {
    // Se l'utente cancella il testo, svuotiamo subito i suggerimenti.
    if (!query.trim()) {
      setSuggestions([])
      return
    }

    // Debounce: aspettiamo mezzo secondo prima di chiamare l'API.
    const timer = setTimeout(() => {
      fetch(`http://localhost:3333/products?search=${query}`)
        .then((res) => res.json())
        .then((data) => setSuggestions(data))
        .catch((error) => console.error(error))
    }, 500)

    // Cleanup: se query cambia, cancelliamo il timer precedente.
    return () => clearTimeout(timer)
  }, [query])

  return (
    <main className="app">
      <div className="autocomplete">
        <h1>Autocomplete</h1>

        <input
          type="text"
          placeholder="Cerca un prodotto..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {suggestions.length > 0 && (
          <ul className="suggestions">
            {suggestions.map((product) => (
              <li key={product.id}>{product.name}</li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
  
}

export default App
