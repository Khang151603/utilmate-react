import MovieItem from './movie-item'
import { useMovieContext } from '../../../../contexts/movie-context';

function MovieList() {
  const { movies } = useMovieContext();
  return (
    <div>
      <ul>
        {movies.map(movie => (
          <MovieItem key={movie.id} title={movie.title} />
        ))}
      </ul>
    </div>
  )
}

export default MovieList