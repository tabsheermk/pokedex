import { useEffect, useState } from "react";
import PokemonCard from "./components/PokemonCard";

export default function App() {
  const [pokemon, setPokemon] = useState({});
  const backendUrl = import.meta.env.VITE_APP_BACKEND_URL;
  // const [name, setName] = useState("");
  const [pokemonList, setPokemonList] = useState([]);
  const cached = localStorage.getItem("pokemonList");

  if (cached.length > 0) {
    setPokemonList(JSON.parse(cached));
  }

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
    fetch(`${backendUrl}/pokemons/pikachu`)
      .then((res) => res.json())
      .then((data) => setPokemon(data));

    console.log(pokemon);
  }, []);

  return (
    <div className="text-red-900 bg-gray-100">
      <PokemonCard
        id={pokemon.id}
        name={pokemon.name}
        sprites={pokemon.sprites}
        types={pokemon.types}
        abilities={pokemon.abilities}
        stats={pokemon.stats}
      />
      Hello, World
    </div>
  );
}
