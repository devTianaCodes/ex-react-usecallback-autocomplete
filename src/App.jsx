import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])

  const fetchProducts = async (query) => {

    // Se l'input e vuoto, svuoto la lista e fermo la funzione.
    if (!query.trim()) { 
      setSuggestions([])
      return
    }

    try {
      const res = await fetch(`http://localhost:3333/products?search=${query}`)
      const data = await res.json()
      setSuggestions(data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchProducts(query)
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
