import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
    let [query, setQuery] = useState('')
    let navigate = useNavigate()

    let handleSubmit = (e) => {
        e.preventDefault()
        if (query.trim()){
            navigate(`/search?q=${encodeURIComponent(query)}`)
        }
    }

    return (
        <main className="home">
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Search movies..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>
        </main>
    )
}

export default Home