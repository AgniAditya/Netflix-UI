import { useEffect, useState } from "react"
import Navigation from "../components/Navigation"

const Home = () => {
    const [movies,setMovies] = useState([])
    const baseURL = "https://api.imdbapi.dev"
    
    useEffect(() => {
        const getData = async() => {
            try {
                const res = await fetch(`${baseURL}/search/titles?query=movies&limit=50`);
                if(!res.ok) throw new Error(`API error: ${res.status}`);
                const data = await res.json()
                setMovies(data.titles || []);
            } catch (error) {
                console.error(error)
            }
        }
        getData()
    },[])

    return (
        <>
        <Navigation/>
        <div>
            <h1>Movies</h1>
            <div id="title">
                {movies.map((movie) => (
                <p key={movie.id}>{movie.primaryTitle}</p>
                ))}
            </div>
        </div>
        </>
    )
}

export default Home