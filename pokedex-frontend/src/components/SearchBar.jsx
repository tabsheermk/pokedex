import React, { useState, useRef, useEffect } from "react";

export default function SearchBar({ pokemonList = [], onPokemonSelect }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [loading, setLoading] = useState(false);

  const debounceTimeout = useRef(null);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  function filterPokemons(searchTerm) {
    if (!searchTerm?.trim()) {
      setSuggestions([]);
      return;
    }

    setLoading(true);
    const term = searchTerm.toLowerCase();

    const results = pokemonList
      .filter((p) => {
        const name = (typeof p === "string" ? p : p?.name) || "";
        return name.toLowerCase().startsWith(term);
      })
      .slice(0, 20);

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
    }, 180);
  }

  function handleSelect(item) {
    const name = typeof item === "string" ? item : item?.name;
    if (!name) return;
    setQuery(name);
    setSuggestions([]);
    onPokemonSelect(item);
  }

  function handleKeyDown(e) {
    if (e.key === "Home") {
      setActiveIndex(0);
      e.preventDefault();
      return;
    }
    if (e.key === "End") {
      setActiveIndex(suggestions.length - 1);
      e.preventDefault();
      return;
    }

    if (suggestions.length === 0) {
      if (e.key === "Enter" && query.trim()) onPokemonSelect(query.trim());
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
        handleSelect(query.trim());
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

  // Clear debounce on unmount
  useEffect(() => {
    return () => {
      if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    };
  }, []);

  function clearQuery() {
    setQuery("");
    setSuggestions([]);
    setActiveIndex(-1);
    inputRef.current?.focus();
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-xl sm:max-w-2xl lg:max-w-3xl mx-auto"
    >
      {/* Input wrapper for clear button and loading badge */}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Search Pokémon by name"
          className="w-full px-4 pr-20 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
          autoComplete="off"
          aria-activedescendant={
            activeIndex >= 0 ? `pokemon-option-${activeIndex}` : undefined
          }
          aria-controls="pokemon-listbox"
          aria-expanded={suggestions.length > 0}
          role="combobox"
          aria-autocomplete="list"
        />

        {/* Loading indicator */}
        {loading && (
          <div
            className="absolute right-12 top-1/2 -translate-y-1/2 text-xs sm:text-sm text-gray-500 animate-pulse"
            aria-live="polite"
          >
            Loading…
          </div>
        )}

        {/* Clear button (touch-friendly) */}
        {query && (
          <button
            type="button"
            onClick={clearQuery}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 rounded text-sm border border-gray-300 hover:bg-gray-50 active:scale-[0.99]"
            aria-label="Clear search"
          >
            Clear
          </button>
        )}
      </div>

      {/* Suggestions (responsive, full width, anchored) */}
      {suggestions.length > 0 && (
        <ul
          id="pokemon-listbox"
          role="listbox"
          className="absolute left-0 right-0 bg-white border border-gray-300 mt-1 rounded-md shadow z-10 max-h-60 sm:max-h-72 overflow-y-auto"
        >
          {suggestions.map((item, index) => {
            const name = (typeof item === "string" ? item : item?.name) || "";
            const isActive = activeIndex === index;

            return (
              <li
                key={name}
                id={`pokemon-option-${index}`}
                role="option"
                aria-selected={isActive}
                className={`cursor-pointer px-4 py-3 text-sm sm:text-base ${
                  isActive ? "bg-blue-600 text-white" : "hover:bg-blue-100"
                }`}
                onMouseDown={() => handleSelect(item)} // select before blur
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
