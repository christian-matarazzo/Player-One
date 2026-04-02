import apiKey from "./API/Rawg.js"
import { useState } from "react"
import AppHeader from "./components/AppHeader.jsx"


function App() {
  const [games, setGames] = useState([])
  const [search, setSearch] = useState("")


  function handleSearch(e) {
    e.preventDefault()
    if (!search) return;
    apiKey.get("/games", { params: { search } })
      .then(res => setGames(res.data.results))
      .catch(err => console.error(err));
    setSearch("")
  }

  return (
    <>
<AppHeader handleSearch={handleSearch} search={search} setSearch={setSearch} />
          <ul className="list-group">
            {games?.map(game => (
              <li key={game.id} className="list-group-item d-flex align-items-center gap-3">
                <img
                  src={game.background_image}
                  alt={game.name}
                  width={120}
                  height={45}
                  style={{ objectFit: "cover" }}
                />
                <span className="flex-grow-1">{game.name}</span>
                <span className="text-muted">{game.released}</span>
                <span>⭐ {game.rating}</span>
              </li>
            ))}
          </ul>
        </>
  )
}

export default App
