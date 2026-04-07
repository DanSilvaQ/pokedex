"use client";
import { useState, useEffect } from "react";

const POR_PAGINA = 20;

export default function Home() {
  const [pokemons, setPokemons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagina, setPagina] = useState(0);
  const [total, setTotal] = useState(0);
  const [busca, setBusca] = useState("");
  const [resultado, setResultado] = useState<any[] | null>(null);
  const [buscando, setBuscando] = useState(false);
  const [selecionado, setSelecionado] = useState<any | null>(null);
  const [loadingDetalhe, setLoadingDetalhe] = useState(false);

  useEffect(() => {
    if (busca) return;
    carregarPokemons();
  }, [pagina, busca]);

  async function carregarPokemons() {
    setLoading(true);
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${POR_PAGINA}&offset=${pagina * POR_PAGINA}`);
      const data = await res.json();
      setTotal(data.count);
      const detalhes = await Promise.all(
        data.results.map((p: any) => fetch(p.url).then((r) => r.json()))
      );
      setPokemons(detalhes);
    } finally {
      setLoading(false);
    }
  }

  async function buscarPokemon(e: React.FormEvent) {
    e.preventDefault();
    if (!busca.trim()) { setResultado(null); return; }
    setBuscando(true);
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${busca.toLowerCase().trim()}`);
      if (!res.ok) throw new Error("Não encontrado");
      const data = await res.json();
      setResultado([data]);
    } catch {
      setResultado([]);
    } finally {
      setBuscando(false);
    }
  }

  async function abrirDetalhe(p: any) {
    setLoadingDetalhe(true);
    setSelecionado(p);
    setLoadingDetalhe(false);
  }

  function fecharModal() { setSelecionado(null); }

  const lista = resultado ?? pokemons;
  const totalPaginas = Math.ceil(total / POR_PAGINA);

  return (
    <div>
      {/* Header */}
      <div className="header">
        <h1>⚡ PokéDex</h1>
        <p>Explore o mundo Pokémon</p>
      </div>

      {/* Busca */}
      <div className="busca-wrap">
        <form onSubmit={buscarPokemon} style={{ display: "flex", gap: "8px" }}>
          <input
            value={busca}
            onChange={(e) => { setBusca(e.target.value); if (!e.target.value) setResultado(null); }}
            placeholder="Buscar por nome ou número... (Ex: pikachu ou 25)"
          />
          <button type="submit" style={{ padding: "10px 20px", borderRadius: "99px", background: "#e63946", color: "white", border: "none", fontWeight: "700", cursor: "pointer", whiteSpace: "nowrap" }}>
            {buscando ? "..." : "Buscar"}
          </button>
        </form>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="loading">⚡ Carregando Pokémons...</div>
      ) : lista.length === 0 ? (
        <div className="loading">❌ Pokémon não encontrado.</div>
      ) : (
        <div className="grid">
          {lista.map((p) => (
            <div key={p.id} className="card" onClick={() => abrirDetalhe(p)}>
              <img
                src={p.sprites.other["official-artwork"].front_default || p.sprites.front_default}
                alt={p.name}
              />
              <div className="numero">#{String(p.id).padStart(3, "0")}</div>
              <div className="nome">{p.name}</div>
              <div className="tipos">
                {p.types.map((t: any) => (
                  <span key={t.type.name} className={`tipo tipo-${t.type.name}`}>
                    {t.type.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Paginação */}
      {!resultado && !loading && (
        <div className="paginacao">
          <button onClick={() => setPagina((p) => p - 1)} disabled={pagina === 0}>← Anterior</button>
          <span>Página {pagina + 1} de {totalPaginas}</span>
          <button onClick={() => setPagina((p) => p + 1)} disabled={pagina + 1 >= totalPaginas}>Próximo →</button>
        </div>
      )}

      {/* Modal de detalhe */}
      {selecionado && (
        <div className="overlay" onClick={fecharModal}>
          <div className="modal-poke" onClick={(e) => e.stopPropagation()}>
            <button className="fechar" onClick={fecharModal}>✕</button>

            <div className="detalhe-topo">
              <img
                src={selecionado.sprites.other["official-artwork"].front_default || selecionado.sprites.front_default}
                alt={selecionado.name}
              />
              <div className="numero">#{String(selecionado.id).padStart(3, "0")}</div>
              <h2>{selecionado.name}</h2>
              <div className="tipos">
                {selecionado.types.map((t: any) => (
                  <span key={t.type.name} className={`tipo tipo-${t.type.name}`}>{t.type.name}</span>
                ))}
              </div>
            </div>

            <div className="detalhe-info">
              <div className="info-grid" style={{ marginBottom: "1.5rem" }}>
                <div className="info-item">
                  <span>Altura</span>
                  <strong>{(selecionado.height / 10).toFixed(1)} m</strong>
                </div>
                <div className="info-item">
                  <span>Peso</span>
                  <strong>{(selecionado.weight / 10).toFixed(1)} kg</strong>
                </div>
                <div className="info-item">
                  <span>Exp. Base</span>
                  <strong>{selecionado.base_experience} XP</strong>
                </div>
                <div className="info-item">
                  <span>Habilidades</span>
                  <strong style={{ fontSize: "0.8rem", textTransform: "capitalize" }}>
                    {selecionado.abilities.map((a: any) => a.ability.name).join(", ")}
                  </strong>
                </div>
              </div>

              <h3>Estatísticas</h3>
              <div className="stats">
                {selecionado.stats.map((s: any) => (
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
      )}
    </div>
  );
}