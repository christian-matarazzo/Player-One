import { useRef, useEffect } from "react"
export default function AppHeader({ handleSearch, search, setSearch, handleSelectGame, suggestion }) {

    let Ref = useRef(null)

    useEffect(() => {

        function handleClickOutSide(e) {
            if (Ref.current && !Ref.current.contains(e.target)) { setSearch(""); }
        }
        document.addEventListener("mousedown", handleClickOutSide);
        return () => document.removeEventListener("mousedown", handleClickOutSide);

    }, [setSearch])

    return (
        <header>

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
                        <div className="position-relative" ref={Ref}>
                            <form className="d-flex" onSubmit={handleSearch}>
                                <input
                                    className="form-control me-3 search-bar"
                                    type="search"
                                    placeholder="Search"
                                    aria-label="Search"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    autoComplete="off"
                                />
                                <button className="btn btn-outline-success" type="submit">
                                    Search
                                </button>
                            </form>

                            {suggestion.length > 0 && search.trim() !== "" && (
                                <ul
                                    className="list-group shadow"
                                    style={{
                                        position: "absolute",
                                        top: "100%",
                                        left: 0,
                                        right: "4.5rem",
                                        zIndex: 1000,
                                        maxHeight: "400px",
                                        overflowY: "auto",
                                        borderRadius: "0 0 6px 6px",
                                    }}
                                >
                                    {suggestion.map((game) => (
                                        <li
                                            key={game.id}
                                            className="list-group-item list-group-item-action d-flex align-items-center gap-3"
                                            style={{ cursor: "pointer" }}
                                            onMouseDown={() => handleSelectGame(game)}
                                        >
                                            <img
                                                src={game.background_image || "https://via.placeholder.com/60x34"}
                                                alt={game.name}
                                                width={75}
                                                height={45}
                                                style={{ objectFit: "cover", borderRadius: "4px" }}
                                            />
                                            <div className="d-flex flex-column">
                                                <span className="fw-semibold text-dark">{game.name}</span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}
