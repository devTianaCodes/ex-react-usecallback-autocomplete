import { useCallback, useEffect, useState } from 'react'
import { debounce } from 'lodash'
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

  // Debounce: la ricerca parte solo dopo 300ms di pausa.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedFetchProducts = useCallback(debounce(fetchProducts, 300),
    []) // dipendenza vuota perché debounce restituisce una funzione stabile che non cambia ad ogni render

  useEffect(() => {
    debouncedFetchProducts(query)

    return () => debouncedFetchProducts.cancel()// Cancello eventuali ricerche in attesa quando query cambia

  }, [query, debouncedFetchProducts]) // dipendenza da query per eseguire la ricerca ad ogni modifica dell'input,
  //  e da debouncedFetchProducts per assicurarsi che la funzione debounce sia aggiornata se dovesse cambiare 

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
