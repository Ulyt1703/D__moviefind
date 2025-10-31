import React, { useEffect, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { searchMovies } from '../api/tmdb'

function useQuery() {
    return new URLSearchParams(useLocation().search)
}

function SearchResults() {
    let query = useQuery().get('q') || ''
    let [movies, setMovies] = useState([])
    let [loading, setLoading] = useState(false)

    useEffect(() => {
        if (!query){
            return
        }
        setLoading(true)
        searchMovies(query).then(setMovies).finally(() => setLoading(false))
    }, [query])

    return (
        <div className="results">
            <h2>Results: {query}</h2>
            {loading && <p>Loading...</p>}
        <ul>
            {movies.map(movie => (
                <li key={movie.id}>
                    <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
                </li>
            ))}
        </ul>
    </div>
    )
}

export default SearchResults