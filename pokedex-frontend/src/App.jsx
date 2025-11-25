import { useEffect, useState } from "react";
import PokemonCard from "./components/PokemonCard";

export default function App() {
  const [pokemon, setPokemon] = useState({});
  const backendUrl = import.meta.env.VITE_APP_BACKEND_URL;

  useEffect(() => {
    fetch(`${backendUrl}/pokemons/pikachu`)
      .then((res) => res.json())
      .then((data) => setPokemon(data));

    console.log(pokemon);
  }, []);

  return (
    <div className="text-red-900 bg-gray-100">
      <PokemonCard
        name={pokemon.name}
        url={pokemon.sprites?.front_default}
        id={pokemon.id}
      />
      Hello, World
    </div>
  );
}
