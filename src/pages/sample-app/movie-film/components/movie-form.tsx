import React from "react";
import Button from "../../../../components/ui/button"
import { useMovieContext } from "../../../../contexts/movie-context";

function MovieForm() {
  const { addMovie } = useMovieContext();
  const [title, setTitle] = React.useState('');

  return (
    <div>
      <h3 className="text-4xl font-bold">Movie Form</h3>
      <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="border" /> 
      <Button className="border cursor-pointer" onClick={() => addMovie(title)}>Add Movie</Button>
    </div>
  )
}

export default MovieForm