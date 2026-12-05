import { MovieProvider } from "../../../contexts/movie-context"
import MovieForm from "./components/movie-form"
import MovieList from "./components/movie-list"
import MovieTotal from "./components/movie-total"

function MovieFilm() {
  return (
    <MovieProvider>
      <MovieForm />

      <MovieTotal />

      <div>
        <MovieList />
      </div>

    </MovieProvider>
  )
}

export default MovieFilm