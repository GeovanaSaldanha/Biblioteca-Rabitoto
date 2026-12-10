export default function FilterBar({
  genres,
  selectedGenre,
  onSelectGenre,
}) {
  return (
    <nav aria-label="Filtros por gênero"
    className="flex flex-wrap items-center gap-2">
      {genres.map((genre) => (
        <button
          key={genre}
          type="button"
          aria-pressed={selectedGenre === genre}
          onClick={() => onSelectGenre(genre)}
        >
          {genre}
        </button>
      ))}
    </nav>
  );
}