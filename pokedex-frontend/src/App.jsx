import { useEffect, useState } from "react";
import PokemonCard from "./components/PokemonCard";

export default function App() {
  const [pokemon, setPokemon] = useState({});
  const backendUrl = import.meta.env.VITE_APP_BACKEND_URL;
  const [name, setName] = useState("");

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
