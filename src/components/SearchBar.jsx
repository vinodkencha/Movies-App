function SearchBar({ search, setSearch, fetchMovies }) {
  return (
    <div className="search">
      <input
        value={search}
        placeholder="Search movies..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={() => fetchMovies(search)}>Search</button>
    </div>
  );
}

export default SearchBar;
