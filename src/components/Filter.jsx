export default function Filter({ filter, setFilter, handleFilter, genres }) {



    return (
        <>
            <div>
                <select name="filter" id="filterSelect" onChange={handleFilter}>
                    <option value="All">All Games</option>
                    {genres.map((genres, index) => (<option key={index} value={genres}>{genres}</option>))}

                </select>
            </div>
        </>
    )
}