export default function PokemonCard({ name, id, url }) {
  return (
    <div>
      <h2>Pokemon Card</h2>
      <h3>{name}</h3>
      <h4>{id}</h4>
      <img src={url} alt={name} />
    </div>
  );
}
