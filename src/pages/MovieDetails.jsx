import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getMovieDetails } from '../api/tmdb'

function MovieDetails() {
    let { id } = useParams()
    let [movie, setMovie] = useState(null)

    useEffect(() => {
        getMovieDetails(id).then(setMovie)
    }, [id])

    if (!movie){
        return <p>Loading...</p>
    }

    let img = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : ''

    return (
        <div className="details">
            <Link to="/">Go back</Link>
            <h2>{movie.title}</h2>
            {img && <img src={img} alt={movie.title} />}
                <p><b>Release date:</b> {movie.release_date}</p>
                <p><b>Description:</b> {movie.overview}</p>
                <p><b>Rate:</b> ★ {movie.vote_average}</p>
        </div>
    )
}

export default MovieDetails