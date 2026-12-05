interface MovieItemProps {
  title: string
}

function MovieItem({ title }: MovieItemProps) {
  return (
      <li>Title: {title}</li>
  )
}

export default MovieItem