export default function List({ games, filteredGames }) {
    return (
        <>
            <ul className="list-group">
                {filteredGames?.map(game => (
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