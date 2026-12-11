import { useMovieContext } from '../../../../contexts/movie-context'

function MovieTotal() {
  const { movies } = useMovieContext();

  return (
    <div>
      <b>Movie Total</b>: {movies.length}
    </div>
  )
}

export default MovieTotal