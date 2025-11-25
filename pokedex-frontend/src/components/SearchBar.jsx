import React, { useState, useRef, useEffect } from "react";

export default function SearchBar({ pokemonList = [], onPokemonSelect }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [loading, setLoading] = useState(false);

  const debounceTimeout = useRef(null);
  const containerRef = useRef(null);

  // Filter from the provided pokemonList prop (no I/O here)
  function filterPokemons(searchTerm) {
    if (!searchTerm) {
      setSuggestions([]);
      return;
    }

    setLoading(true);
    const term = searchTerm.toLowerCase();

    // Support both shapes: [{ name, url }] or [{ name }]
    const results = pokemonList
      .filter((p) => {
        const name = (typeof p === "string" ? p : p?.name) || "";
        return name.toLowerCase().includes(term);
      })
      .slice(0, 20); // keep list snappy

    setSuggestions(results);
    setLoading(false);
  }

  function handleChange(e) {
    const val = e.target.value;
    setQuery(val);
    setActiveIndex(-1);

    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    debounceTimeout.current = setTimeout(() => {
      filterPokemons(val);
    }, 200);
  }

  function handleSelect(item) {
    const name = typeof item === "string" ? item : item?.name;
    if (!name) return;
    setQuery(name);
    setSuggestions([]);
    onPokemonSelect(item);
  }

  function handleKeyDown(e) {
    if (suggestions.length === 0) {
      if (e.key === "Enter" && query.trim()) {
        onPokemonSelect(query.trim());
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0) handleSelect(suggestions[activeIndex]);
      else if (query.trim()) {
        onPokemonSelect(query.trim());
        setSuggestions([]);
      }
    } else if (e.key === "Escape") {
      setSuggestions([]);
      setActiveIndex(-1);
    }
  }

  // Close suggestions when clicking outside
  useEffect(() => {
    function onDocClick(e) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target)) {
        setSuggestions([]);
        setActiveIndex(-1);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div ref={containerRef} className="w-full max-w-md relative">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Search Pokémon by name"
        className="w-full px-4 py-2 border border-gray-300 rounded outline-none focus:ring-2 focus:ring-blue-400"
        autoComplete="off"
        aria-activedescendant={
          activeIndex >= 0 ? `pokemon-option-${activeIndex}` : undefined
        }
        aria-controls="pokemon-listbox"
        aria-expanded={suggestions.length > 0}
        role="combobox"
      />

      {loading && (
        <div className="absolute right-3 top-3 text-gray-500 animate-pulse">
          Loading…
        </div>
      )}

      {suggestions.length > 0 && (
        <ul
          id="pokemon-listbox"
          role="listbox"
          className="absolute bg-white border border-gray-300 w-full mt-1 rounded shadow z-10 max-h-60 overflow-y-auto"
        >
          {suggestions.map((item, index) => {
            const name = (typeof item === "string" ? item : item?.name) || "";
            return (
              <li
                key={name}
                id={`pokemon-option-${index}`}
                role="option"
                aria-selected={activeIndex === index}
                className={`cursor-pointer px-4 py-2 ${
                  activeIndex === index
                    ? "bg-blue-600 text-white"
                    : "hover:bg-blue-100"
                }`}
                onMouseDown={() => handleSelect(item)}
              >
                {name.charAt(0).toUpperCase() + name.slice(1)}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
