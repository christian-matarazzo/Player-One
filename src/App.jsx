import apiKey from "./API/Rawg.js"
import {useState } from "react"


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
         <header>
            <>
                <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                    <div className="container-fluid">
                        <a className="navbar-brand" href="#">Player One.</a>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <a className="nav-link active" aria-current="page" href="#">Home</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#">Link</a>
                                </li>
                            </ul>
                            <form action="" onSubmit={handleSearch} className="d-flex">
                                <input value={search} onChange={(e) => setSearch(e.target.value)} className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                                <button className="btn btn-outline-success" type="submit">Search</button>
                            </form>
                        </div>
                    </div>
                </nav>
            </>
        </header>
 </>
  )
}

export default App
