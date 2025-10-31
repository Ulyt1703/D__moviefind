import axios from 'axios'

let API_KEY = process.env.REACT_APP_TMDB_KEY
let BASE_URL = 'https://api.themoviedb.org/3'

export const searchMovies = async (query) => {
    let { data } = await axios.get(`${BASE_URL}/search/movie`, {
        params: { api_key: API_KEY, query, language: 'EN' }
    })
    return data.results
}

export const getMovieDetails = async (id) => {
    let { data } = await axios.get(`${BASE_URL}/movie/${id}`, {
        params: { api_key: API_KEY, language: 'EN' }
    })
    return data
}