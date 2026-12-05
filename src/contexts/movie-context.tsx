import React from 'react';

export interface IMovie {
  id: number,
  title: string
}

interface MovieContextProps {
  movies: IMovie[],
  addMovie: (title: string) => void
}

export const MovieContext = React.createContext<MovieContextProps | undefined>(undefined);

export const MovieProvider = ({ children }: React.PropsWithChildren) => {
  const [movies, setMovies] = React.useState<IMovie[]>([]);

  function addMovie(title: string) {
    const newMovie = {
      id: Date.now(),
      title
    }
    setMovies(prevState => [...prevState, newMovie])
  }
 
  return (
    <MovieContext.Provider
      value={{
        movies,
        addMovie
      }}
    >
      {children}
    </MovieContext.Provider>
  )
}

export const useMovieContext = () => {
  const context = React.useContext(MovieContext);

  if(!context) {
    throw new Error('Component not wrapper by Movie Context')
  }

  return context;
}