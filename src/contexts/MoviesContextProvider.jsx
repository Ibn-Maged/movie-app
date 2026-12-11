import axios from "axios";
import { createContext, useEffect, useState } from "react"

export const moviesContext = createContext();

const apiKey = `&api_key=${import.meta.env.VITE_TMDB_API_KEY}`;
const url = "https://api.themoviedb.org/3";
const discoverPath = "/discover/movie?sort_by=popularity.desc";
const genrePath = "/genre/movie/list?"

const MoviesContextProvider = ({children}) => {
  const [movies, setMovies] = useState([]);
  const [movieGenres, setGenres] = useState([]);

  const addMovie = (movie)=>{
    setMovies([...movies, movie]);
    return movies.length;
  }
  useEffect(()=>{
    axios.get(url + discoverPath + apiKey).then(res=>setMovies(res.data.results));
    axios.get(url + genrePath + apiKey).then(res=>setGenres(res.data.genres));
  }, [])

  return (
    <moviesContext.Provider value={{movies, movieGenres, addMovie }}>
        {children}
    </moviesContext.Provider>
  )
}

export default MoviesContextProvider