import { useEffect, useState } from "react";
import PokemonCard from "./components/PokemonCard";
import SearchBar from "./components/SearchBar";

export default function App() {
  const backendUrl = import.meta.env.VITE_APP_BACKEND_URL;

  const [pokemonList, setPokemonList] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("pokemonList")) || [];
    } catch {
      return [];
    }
  });

  const [selectedName, setSelectedName] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [loadingPokemon, setLoadingPokemon] = useState(false);
  const [pokemonError, setPokemonError] = useState(null);

  useEffect(() => {
    if (!backendUrl) return;
    if (pokemonList.length > 0) return;

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${backendUrl}/pokemons`);
        const data = await res.json();
        if (cancelled) return;
        const results = data?.results ?? [];
        setPokemonList(results);
        localStorage.setItem("pokemonList", JSON.stringify(results));
      } catch {
        // swallow for now
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [backendUrl, pokemonList.length]);

  useEffect(() => {
    if (!backendUrl) return;
    if (!selectedName) return;

    let cancelled = false;
    setLoadingPokemon(true);
    setPokemonError(null);

    (async () => {
      try {
        const res = await fetch(`${backendUrl}/pokemons/${selectedName}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!cancelled) setPokemon(data);
      } catch (e) {
        if (!cancelled) setPokemonError(e.message || "Failed to load Pokémon");
      } finally {
        if (!cancelled) setLoadingPokemon(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [selectedName, backendUrl]);

  function handlePokemonSelect(item) {
    const name = typeof item === "string" ? item : item?.name;
    if (!name) return;
    setPokemon(null);
    setSelectedName(String(name).toLowerCase());
  }

  const shouldShowCard =
    !loadingPokemon && !pokemonError && pokemon && Boolean(pokemon.id);

  return (
    <div className="min-h-screen bg-white">
      {/* Page container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered header */}
        <header className="pt-8 sm:pt-12">
          <h1 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
            Pokédex
          </h1>
          <p className="mt-2 text-center text-sm text-gray-600 sm:text-base">
            Search a Pokémon and view its details
          </p>
        </header>

        {/* Centered search bar */}
        <section className="mt-6 flex justify-center">
          <div className="w-full max-w-xl sm:max-w-2xl">
            <SearchBar
              pokemonList={pokemonList}
              onPokemonSelect={handlePokemonSelect}
            />
          </div>
        </section>

        {/* Responsive content area */}
        <section className="mt-8 pb-12">
          <div className="grid grid-cols-1 place-items-center">
            <div className="w-full max-w-xl sm:max-w-2xl lg:max-w-4xl">
              {loadingPokemon && (
                <p className="text-center text-gray-700" aria-live="polite">
                  Loading Pokémon…
                </p>
              )}

              {pokemonError && (
                <p className="text-center text-red-600" role="alert">
                  Error: {pokemonError}
                </p>
              )}

              {shouldShowCard && (
                <div className="mx-auto">
                  <PokemonCard
                    id={pokemon.id}
                    name={pokemon.name}
                    sprites={pokemon.sprites}
                    types={pokemon.types}
                    abilities={pokemon.abilities}
                    stats={pokemon.stats}
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
