import apiKey from "./API/Rawg.js"
import { useState } from "react"
import AppHeader from "./components/AppHeader.jsx"
import List from "./components/List.jsx"
import Filter from "./components/Filter.jsx"

function App() {
  const [games, setGames] = useState([])
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("All")

  const filteredGames = games.filter(game => {
    if (filter === "All") return true;

    return game.genres.some(game => game.name == filter); /* we need to use some() to resolve Deeply Nested Objects issue made by RAWG API JSON response */
  }).filter(game => game.name.toLowerCase().includes(search.toLocaleLowerCase()))


  function handleFilter(e) {
    e.preventDefault()
    setFilter(e.target.value)
  }

  function handleSearch(e) {
    e.preventDefault()
    if (!search) return;
    apiKey.get("/games", { params: { search } })
      .then(res => setGames(res.data.results))
      .catch(err => console.error(err));
  }

  return (
    <>
      <AppHeader handleSearch={handleSearch} search={search} setSearch={setSearch} />
      <Filter filter={filter} setFilter={setFilter} handleFilter={handleFilter}></Filter>
      <List games={games} filteredGames={filteredGames}></List>
    </>
  )
}

export default App
