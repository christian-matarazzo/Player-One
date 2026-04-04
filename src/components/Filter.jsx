export default function Filter({ filter, setFilter, handleFilter }) {

    return (
        <>
            <div>
                <select name="filter" id="filterSelect" onChange={handleFilter}>
                    <option value="All">All Games</option>
                    <option value="Action">Action</option>
                    <option value="RPG">Role Play</option>
                    <option value="Puzzle">Puzzle</option>
                </select>
            </div>
        </>
    )
}