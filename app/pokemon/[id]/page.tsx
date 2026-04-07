import Link from "next/link";

export default async function DetalhePokemon({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const p = await res.json();

  return (
    <div>
      <div className="header">
        <h1>⚡ PokéDex</h1>
      </div>

      <div className="detalhe-wrap">
        <Link href="/" className="btn-voltar">← Voltar</Link>

        <div className="detalhe-card">
          <div className="detalhe-topo">
            <img
              src={p.sprites.other["official-artwork"].front_default || p.sprites.front_default}
              alt={p.name}
            />
            <div className="numero">#{String(p.id).padStart(3, "0")}</div>
            <h2>{p.name}</h2>
            <div className="tipos">
              {p.types.map((t: any) => (
                <span key={t.type.name} className={`tipo tipo-${t.type.name}`}>
                  {t.type.name}
                </span>
              ))}
            </div>
          </div>

          <div className="detalhe-info">
            <div className="info-grid" style={{ marginBottom: "1.5rem" }}>
              <div className="info-item">
                <span>Altura</span>
                <strong>{(p.height / 10).toFixed(1)} m</strong>
              </div>
              <div className="info-item">
                <span>Peso</span>
                <strong>{(p.weight / 10).toFixed(1)} kg</strong>
              </div>
              <div className="info-item">
                <span>Experiência Base</span>
                <strong>{p.base_experience} XP</strong>
              </div>
              <div className="info-item">
                <span>Habilidades</span>
                <strong style={{ fontSize: "0.85rem", textTransform: "capitalize" }}>
                  {p.abilities.map((a: any) => a.ability.name).join(", ")}
                </strong>
              </div>
            </div>

            <h3>Estatísticas</h3>
            <div className="stats">
              {p.stats.map((s: any) => (
                <div key={s.stat.name} className="stat">
                  <span className="stat-nome">{s.stat.name}</span>
                  <span className="stat-valor">{s.base_stat}</span>
                  <div className="stat-barra-wrap">
                    <div className="stat-barra" style={{ width: `${Math.min(s.base_stat, 255) / 255 * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}