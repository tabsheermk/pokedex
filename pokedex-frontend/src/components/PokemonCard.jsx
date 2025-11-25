export default function PokemonCard({
  id,
  name,
  sprites,
  types,
  abilities,
  stats,
}) {
  const displayName = name ? name[0].toUpperCase() + name.slice(1) : "";

  return (
    <div className="w-72 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col items-center">
        <img
          src={sprites?.front_default}
          alt={name}
          className="h-28 w-28 image-render-pixel"
        />
        <h2 className="mt-2 text-lg font-semibold tracking-tight">
          #{id} {displayName}
        </h2>
      </div>

      <div className="mt-3">
        <div className="text-sm font-medium text-gray-700">Types</div>
        <div className="mt-1 flex flex-wrap gap-2">
          {types?.map((t, i) => {
            const typeName = t.type.name;
            return (
              <span
                key={i}
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${typeClass(
                  typeName
                )}`}
              >
                {typeName}
              </span>
            );
          })}
        </div>
      </div>

      <div className="mt-4">
        <div className="text-sm font-medium text-gray-700">Abilities</div>
        <ul className="mt-1 list-disc space-y-1 pl-5 text-sm capitalize text-gray-800">
          {abilities?.map((a, i) => (
            <li key={i}>{a.ability.name}</li>
          ))}
        </ul>
      </div>

      <div className="mt-4">
        <div className="text-sm font-medium text-gray-700">Stats</div>
        <ul className="mt-2 space-y-2">
          {stats?.map((s, i) => {
            const label = s.stat.name.replace("special-", "sp-");
            const pct = Math.min(100, Math.round((s.base_stat / 255) * 100));
            return (
              <li key={i} className="text-xs">
                <div className="mb-1 flex items-center justify-between">
                  <span className="capitalize text-gray-700">{label}</span>
                  <span className="font-mono text-gray-900">{s.base_stat}</span>
                </div>
                <div className="h-2 w-full rounded bg-gray-200">
                  <div
                    className="h-2 rounded bg-gray-800"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function typeClass(t) {
  switch (t) {
    case "normal":
      return "bg-gray-100 text-gray-800 ring-1 ring-gray-200";
    case "fire":
      return "bg-orange-100 text-orange-800 ring-1 ring-orange-200";
    case "water":
      return "bg-blue-100 text-blue-800 ring-1 ring-blue-200";
    case "electric":
      return "bg-yellow-100 text-yellow-800 ring-1 ring-yellow-200";
    case "grass":
      return "bg-green-100 text-green-800 ring-1 ring-green-200";
    case "ice":
      return "bg-cyan-100 text-cyan-800 ring-1 ring-cyan-200";
    case "fighting":
      return "bg-red-100 text-red-800 ring-1 ring-red-200";
    case "poison":
      return "bg-purple-100 text-purple-800 ring-1 ring-purple-200";
    case "ground":
      return "bg-amber-100 text-amber-800 ring-1 ring-amber-200";
    case "flying":
      return "bg-indigo-100 text-indigo-800 ring-1 ring-indigo-200";
    case "psychic":
      return "bg-pink-100 text-pink-800 ring-1 ring-pink-200";
    case "bug":
      return "bg-lime-100 text-lime-800 ring-1 ring-lime-200";
    case "rock":
      return "bg-stone-100 text-stone-800 ring-1 ring-stone-200";
    case "ghost":
      return "bg-violet-100 text-violet-800 ring-1 ring-violet-200";
    case "dragon":
      return "bg-sky-100 text-sky-800 ring-1 ring-sky-200";
    case "dark":
      return "bg-zinc-200 text-zinc-900 ring-1 ring-zinc-300";
    case "steel":
      return "bg-slate-100 text-slate-800 ring-1 ring-slate-200";
    case "fairy":
      return "bg-rose-100 text-rose-800 ring-1 ring-rose-200";
    default:
      return "bg-gray-100 text-gray-800 ring-1 ring-gray-200";
  }
}
