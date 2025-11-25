export default function PokemonCard({
  id,
  name,
  sprites,
  types = [],
  abilities = [],
  stats = [],
}) {
  const displayName = name ? name[0].toUpperCase() + name.slice(1) : "";

  const spriteUrl = sprites?.front_default || "";

  const paddedId = typeof id === "number" ? String(id).padStart(3, "0") : id;

  return (
    <div className="mx-auto w-full max-w-md sm:max-w-lg rounded-xl border border-gray-200 bg-white p-4 sm:p-6 shadow-sm">
      {/* Header / Image */}
      <div className="flex flex-col items-center text-center">
        <div className="relative w-full aspect-square max-w-[16rem] sm:max-w-[20rem]">
          {spriteUrl ? (
            <img
              src={spriteUrl}
              alt={displayName || "Pokémon sprite"}
              className="absolute inset-0 h-full w-full object-contain"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div
              className="absolute inset-0 grid place-items-center rounded-md bg-gray-50 text-gray-400"
              aria-label="No image available"
            >
              No image
            </div>
          )}
        </div>

        <h2 className="mt-3 text-xl sm:text-2xl font-semibold tracking-tight">
          {paddedId ? `#${paddedId} ` : ""}
          {displayName}
        </h2>
      </div>

      {/* Types */}
      {types.length > 0 && (
        <section className="mt-4">
          <h3 className="text-sm font-medium text-gray-700">Types</h3>
          <div className="mt-2 flex flex-wrap gap-2 justify-center sm:justify-start">
            {types.map((t, i) => {
              const typeName = t?.type?.name || "";
              return (
                <span
                  key={`${typeName}-${i}`}
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${typeClass(
                    typeName
                  )}`}
                >
                  {typeName}
                </span>
              );
            })}
          </div>
        </section>
      )}

      {/* Abilities */}
      {abilities.length > 0 && (
        <section className="mt-5">
          <h3 className="text-sm font-medium text-gray-700">Abilities</h3>
          <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1 text-sm capitalize text-gray-800">
            {abilities.map((a, i) => (
              <li
                key={`${a?.ability?.name || i}`}
                className="list-disc list-inside"
              >
                {a?.ability?.name}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Stats */}
      {stats.length > 0 && (
        <section className="mt-5">
          <h3 className="text-sm font-medium text-gray-700">Stats</h3>
          <ul className="mt-3 space-y-3">
            {stats.map((s, i) => {
              const label = (s?.stat?.name || "").replace("special-", "sp-");
              const base = Number(s?.base_stat) || 0;
              const pct = Math.min(100, Math.round((base / 255) * 100));
              return (
                <li key={`${label}-${i}`} className="text-xs sm:text-sm">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="capitalize text-gray-700">{label}</span>
                    <span className="font-mono text-gray-900">{base}</span>
                  </div>
                  <div
                    className="h-2 w-full rounded bg-gray-200"
                    role="progressbar"
                    aria-valuenow={base}
                    aria-valuemin={0}
                    aria-valuemax={255}
                    aria-label={`${label} ${base}`}
                    title={`${label}: ${base}`}
                  >
                    <div
                      className="h-2 rounded bg-gray-800"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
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
