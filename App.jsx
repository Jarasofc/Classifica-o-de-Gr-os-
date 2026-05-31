import { useState, useEffect } from "react";

const CULTURAS = {
  soja: {
    nome: "Soja",
    emoji: "🫘",
    cor: "#c8a84b",
    corClara: "#f5e6c0",
    parametros: [
      { id: "avariados", label: "Grãos Avariados", limite: 8, critico: true },
      { id: "ardidos", label: "Ardidos / Mofados", sublabel: "(dentro dos Avariados)", limite: 6, sub: true },
      { id: "esverdeados", label: "Esverdeados", limite: 8 },
      { id: "quebrados", label: "Quebrados / Partidos", limite: 30 },
      { id: "impurezas", label: "Impurezas / Matérias Estranhas", limite: 1 },
      { id: "umidade", label: "Umidade (%)", limite: 14, unidade: "%" },
    ],
    classTable: [
      { classe: "C1", cond: (v) => v.avariados <= 2 && v.esverdeados <= 4 && v.quebrados <= 20 && v.impurezas <= 0.5 },
      { classe: "C2", cond: (v) => v.avariados <= 4 && v.esverdeados <= 6 && v.quebrados <= 25 && v.impurezas <= 1 },
      { classe: "C3", cond: (v) => v.avariados <= 8 && v.esverdeados <= 8 && v.quebrados <= 30 && v.impurezas <= 1 },
      { classe: "Fora", cond: () => true },
    ],
  },
  milho: {
    nome: "Milho",
    emoji: "🌽",
    cor: "#e8a020",
    corClara: "#fdf0d0",
    parametros: [
      { id: "avariados", label: "Grãos Avariados", limite: 12, critico: true },
      { id: "ardidos", label: "Ardidos / Mofados", sublabel: "(dentro dos Avariados)", limite: 6, sub: true },
      { id: "carunchados", label: "Carunchados / Brotados", limite: 6 },
      { id: "quebrados", label: "Quebrados / Fragmentos", limite: 6 },
      { id: "impurezas", label: "Impurezas / Matérias Estranhas", limite: 1 },
      { id: "umidade", label: "Umidade (%)", limite: 14, unidade: "%" },
    ],
    classTable: [
      { classe: "C1", cond: (v) => v.avariados <= 6 && v.carunchados <= 2 && v.quebrados <= 2 && v.impurezas <= 0.5 },
      { classe: "C2", cond: (v) => v.avariados <= 9 && v.carunchados <= 4 && v.quebrados <= 4 && v.impurezas <= 1 },
      { classe: "C3", cond: (v) => v.avariados <= 12 && v.carunchados <= 6 && v.quebrados <= 6 && v.impurezas <= 1 },
      { classe: "Fora", cond: () => true },
    ],
  },
};

function getClasse(cultura, valores) {
  for (const row of cultura.classTable) {
    if (row.cond(valores)) return row.classe;
  }
  return "Fora";
}

function StatusBadge({ valor, limite }) {
  if (valor === "" || valor === null || isNaN(valor)) return null;
  const ok = parseFloat(valor) <= limite;
  return (
    <span style={{
      display: "inline-block",
      padding: "2px 10px",
      borderRadius: 20,
      fontSize: 12,
      fontWeight: 700,
      background: ok ? "#d4f7e0" : "#fde0e0",
      color: ok ? "#1a7a40" : "#c0392b",
      marginLeft: 8,
      letterSpacing: 0.5,
    }}>
      {ok ? "✓ OK" : "✗ Acima"}
    </span>
  );
}

export default function App() {
  const [cultura, setCultura] = useState("soja");
  const [pesoTotal, setPesoTotal] = useState("");
  const [pesos, setPesos] = useState({});
  const [resultado, setResultado] = useState(null);
  const [animar, setAnimar] = useState(false);

  const cult = CULTURAS[cultura];

  useEffect(() => {
    setPesos({});
    setResultado(null);
    setPesoTotal("");
  }, [cultura]);

  const handlePeso = (id, val) => {
    setPesos((prev) => ({ ...prev, [id]: val }));
    setResultado(null);
  };

  const calcular = () => {
    const total = parseFloat(pesoTotal);
    if (!total || total <= 0) return;

    const valores = {};
    for (const p of cult.parametros) {
      const v = parseFloat(pesos[p.id]);
      if (p.unidade === "%") {
        valores[p.id] = isNaN(v) ? 0 : v;
      } else {
        valores[p.id] = isNaN(v) ? 0 : (v / total) * 100;
      }
    }

    const classe = getClasse(cult, valores);
    setResultado({ valores, classe });
    setAnimar(true);
    setTimeout(() => setAnimar(false), 600);
  };

  const classeColor = {
    C1: { bg: "#d4f7e0", text: "#1a7a40", label: "Classe 1 — Excelente" },
    C2: { bg: "#fff4cc", text: "#8a6200", label: "Classe 2 — Boa" },
    C3: { bg: "#ffe5cc", text: "#9a4400", label: "Classe 3 — Regular" },
    Fora: { bg: "#fde0e0", text: "#c0392b", label: "Fora de Padrão" },
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #1a1200 0%, #2d2000 50%, #1a1200 100%)",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      padding: "24px 16px 48px",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "fixed", inset: 0,
        backgroundImage: "radial-gradient(ellipse at 20% 20%, rgba(200,168,75,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(232,160,32,0.06) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 520, margin: "0 auto", position: "relative" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 11, letterSpacing: 4, color: "#c8a84b", textTransform: "uppercase", marginBottom: 8 }}>
            Classificação de Grãos
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: "#f5e6c0", margin: 0, letterSpacing: -0.5, textShadow: "0 2px 20px rgba(200,168,75,0.3)" }}>
            {cult.emoji} Classificador {cult.nome}
          </h1>
          <div style={{ fontSize: 12, color: "#8a7040", marginTop: 6 }}>
            Insira os pesos em gramas para calcular as porcentagens
          </div>
        </div>

        {/* Seletor de cultura */}
        <div style={{
          display: "flex", background: "rgba(255,255,255,0.04)", borderRadius: 14,
          padding: 4, marginBottom: 24, border: "1px solid rgba(200,168,75,0.15)",
        }}>
          {Object.entries(CULTURAS).map(([key, c]) => (
            <button key={key} onClick={() => setCultura(key)} style={{
              flex: 1, padding: "10px 0", borderRadius: 10, border: "none", cursor: "pointer",
              fontFamily: "inherit", fontSize: 14, fontWeight: 700, transition: "all 0.25s",
              background: cultura === key ? c.cor : "transparent",
              color: cultura === key ? "#1a1200" : "#8a7040", letterSpacing: 0.5,
            }}>
              {c.emoji} {c.nome}
            </button>
          ))}
        </div>

        {/* Card principal */}
        <div style={{
          background: "rgba(255,255,255,0.04)", border: "1px solid rgba(200,168,75,0.2)",
          borderRadius: 20, padding: "24px 20px", backdropFilter: "blur(10px)",
        }}>

          {/* Peso total */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 12, color: "#c8a84b", letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>
              Peso Total da Amostra (g)
            </label>
            <input
              type="number" min="0" value={pesoTotal}
              onChange={(e) => { setPesoTotal(e.target.value); setResultado(null); }}
              placeholder="Ex: 500"
              style={{
                width: "100%", padding: "12px 14px", borderRadius: 10,
                border: "1.5px solid rgba(200,168,75,0.35)", background: "rgba(200,168,75,0.06)",
                color: "#f5e6c0", fontSize: 18, fontFamily: "inherit", fontWeight: 700,
                outline: "none", boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(200,168,75,0.3), transparent)", margin: "16px 0" }} />

          {/* Parâmetros */}
          {cult.parametros.map((p) => {
            const v = parseFloat(pesos[p.id]);
            const porcentagem = p.unidade === "%" ? v : (pesoTotal && !isNaN(v)) ? (v / parseFloat(pesoTotal)) * 100 : NaN;

            return (
              <div key={p.id} style={{ marginBottom: 16, paddingLeft: p.sub ? 16 : 0 }}>
                <div style={{ display: "flex", alignItems: "center", marginBottom: 5 }}>
                  {p.sub && <span style={{ color: "#8a7040", marginRight: 6, fontSize: 12 }}>↳</span>}
                  <label style={{ fontSize: 13, color: p.sub ? "#a08040" : "#d4b870", fontWeight: p.critico ? 700 : 400 }}>
                    {p.label}
                    {p.sublabel && <span style={{ fontSize: 11, color: "#8a7040", marginLeft: 4 }}>{p.sublabel}</span>}
                  </label>
                  {pesos[p.id] !== "" && pesos[p.id] !== undefined && (
                    <StatusBadge valor={porcentagem} limite={p.limite} />
                  )}
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input
                    type="number" min="0" value={pesos[p.id] ?? ""}
                    onChange={(e) => handlePeso(p.id, e.target.value)}
                    placeholder={p.unidade === "%" ? "% umidade" : "Peso em gramas"}
                    style={{
                      flex: 1, padding: "10px 12px", borderRadius: 8,
                      border: "1px solid rgba(200,168,75,0.2)", background: "rgba(255,255,255,0.03)",
                      color: "#f5e6c0", fontSize: 15, fontFamily: "inherit", outline: "none", boxSizing: "border-box",
                    }}
                  />
                  {!isNaN(porcentagem) && pesos[p.id] !== "" && pesos[p.id] !== undefined && p.unidade !== "%" && (
                    <div style={{ minWidth: 70, textAlign: "right", fontSize: 15, fontWeight: 700, color: porcentagem <= p.limite ? "#6dd98a" : "#e07070" }}>
                      {porcentagem.toFixed(2)}%
                    </div>
                  )}
                  {p.unidade !== "%" && (
                    <div style={{ fontSize: 11, color: "#8a7040", minWidth: 40 }}>lim: {p.limite}%</div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Botão */}
          <button onClick={calcular} style={{
            width: "100%", marginTop: 12, padding: "14px", borderRadius: 12, border: "none",
            background: `linear-gradient(135deg, ${cult.cor}, #e8b840)`,
            color: "#1a1200", fontSize: 15, fontWeight: 900, fontFamily: "inherit",
            cursor: "pointer", letterSpacing: 1, textTransform: "uppercase",
            boxShadow: "0 4px 20px rgba(200,168,75,0.3)", transition: "transform 0.1s",
          }}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Calcular Classificação
          </button>
        </div>

        {/* Resultado */}
        {resultado && (
          <div style={{
            marginTop: 20, borderRadius: 20,
            border: `2px solid ${classeColor[resultado.classe].text}40`,
            background: `${classeColor[resultado.classe].bg}18`,
            padding: "20px",
            animation: animar ? "fadeIn 0.4s ease" : "none",
          }}>
            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <div style={{ fontSize: 11, letterSpacing: 3, color: "#8a7040", textTransform: "uppercase" }}>Resultado</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: classeColor[resultado.classe].text, marginTop: 4 }}>
                {classeColor[resultado.classe].label}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {cult.parametros.map((p) => {
                const val = resultado.valores[p.id];
                const ok = val <= p.limite;
                return (
                  <div key={p.id} style={{
                    background: ok ? "rgba(26,122,64,0.12)" : "rgba(192,57,43,0.12)",
                    border: `1px solid ${ok ? "rgba(26,122,64,0.25)" : "rgba(192,57,43,0.25)"}`,
                    borderRadius: 10, padding: "10px 12px",
                  }}>
                    <div style={{ fontSize: 11, color: "#8a7040", marginBottom: 2 }}>{p.label}</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: ok ? "#6dd98a" : "#e07070" }}>
                      {val.toFixed(2)}{p.unidade || "%"}
                    </div>
                    <div style={{ fontSize: 10, color: "#6a5030" }}>limite: {p.limite}{p.unidade || "%"}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: 28, fontSize: 11, color: "#4a3820", letterSpacing: 1 }}>
          Baseado nas normas MAPA — IN nº 11/2007 (Soja) e IN nº 60/2011 (Milho)
        </div>
      </div>

      <style>{`
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button { opacity: 0.4; }
        input::placeholder { color: #5a4828; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
