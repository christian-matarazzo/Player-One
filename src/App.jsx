import apiKey from "./API/Rawg.js"
import { useState } from "react"
import AppHeader from "./components/AppHeader.jsx"
import List from "./components/List.jsx"
import Filter from "./components/Filter.jsx"
import './App.css';
function App() {


  /* Arrays */

  const genres = [
    "Action",
    "Indie",
    "Adventure",
    "RPG",
    "Strategy",
    "Shooter",
    "Casual",
    "Simulation",
    "Puzzle",
    "Arcade",
    "Platformer",
    "Massively Multiplayer",
    "Racing",
    "Sports",
    "Fighting",
    "Family",
    "Board Games",
    "Card",
    "Educational"
  ]

  let filteredGames

  /* Array ends */





  const [games, setGames] = useState([])
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("All")

  function handleSelectGame(game) {
    setSearch(game.name)
    setGames([game])
  }
  const suggestion = search.trim().length > 1 ? games.filter((game) =>
    game.name.toLowerCase().includes(search.toLowerCase())).slice(0, 4) : []

  filteredGames = games.filter(game => {
    if (filter === "All") return true;

    return game.genres.some(genre => genre.name == filter); /* we need to use some() to resolve Deeply Nested Objects issue made by RAWG API JSON response */
  }).filter(game => game.name.toLowerCase().includes(search.toLowerCase()))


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
      <AppHeader handleSearch={handleSearch} search={search} setSearch={setSearch} handleSelectGame={handleSelectGame} suggestion={suggestion} />
      <Filter genres={genres} filter={filter} setFilter={setFilter} handleFilter={handleFilter}></Filter>
      <List games={games} filteredGames={filteredGames}></List>
    </>
  )
}

export default App
