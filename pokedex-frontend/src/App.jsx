import { useEffect, useState } from "react";
import PokemonCard from "./components/PokemonCard";
import SearchBar from "./components/SearchBar";

export default function App() {
  const [pokemon, setPokemon] = useState({});
  const backendUrl = import.meta.env.VITE_APP_BACKEND_URL;
  const [selectedName, setSelectedName] = useState("");
  const [loadingPokemon, setLoadingPokemon] = useState(false);
  const [pokemonError, setPokemonError] = useState(null);
  const [pokemonList, setPokemonList] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("pokemonList")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (pokemonList.length > 0) return;

    fetch(`${backendUrl}/pokemons`)
      .then((res) => res.json())
      .then((data) => {
        setPokemonList(data.results);
        localStorage.setItem("pokemonList", JSON.stringify(data.results));
        console.log("Fetched from backend:", data.results);
      })
      .catch((error) => console.error("Error fetching pokemons:", error));
  }, []);

  useEffect(() => {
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
  }, [selectedName]);

  function handlePokemonSelect(item) {
    console.log("Selected:", item);
    const name = typeof item === "string" ? item : item?.name;
    if (!name) return;
    setSelectedName(name.toLowerCase());
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Pokédex</h1>

      <SearchBar
        pokemonList={pokemonList}
        onPokemonSelect={handlePokemonSelect}
      />

      {/* Detail pane */}
      <div className="mt-6">
        {!selectedName && (
          <p className="text-gray-600">Select a Pokémon to view details.</p>
        )}
        {loadingPokemon && <p>Loading Pokémon…</p>}
        {pokemonError && <p className="text-red-600">Error: {pokemonError}</p>}
        {!loadingPokemon && !pokemonError && pokemon && (
          <PokemonCard
            id={pokemon.id}
            name={pokemon.name}
            sprites={pokemon.sprites}
            types={pokemon.types}
            abilities={pokemon.abilities}
            stats={pokemon.stats}
          />
        )}
      </div>
    </div>
  );
}
