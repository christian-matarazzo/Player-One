import apiKey from "./API/Rawg.js"
import { useState } from "react"
import AppHeader from "./components/AppHeader.jsx"
import List from "./components/List.jsx"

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
      <List games={games}></List>
    </>
  )
}

export default App
