import { useState, useMemo } from "react";

/* ═══ Maison Avril Brand Colors ═══ */
const C = {
  bg: "#FFFFFF",
  text: "#2C2420",
  muted: "#8C7E73",
  accent: "#B8784F",
  accentDark: "#9A6340",
  accentBg: "#FAF0E8",
  border: "#E5DDD5",
  subtle: "#F5F1EC",
  ok: "#6B9F73",
  warn: "#D4A23A",
  warnBg: "#FDF8ED",
  warnBorder: "#F0DDA0",
  legal: "#C4574A",
  legalBg: "#FDF2F0",
  legalBorder: "#EDAFAA",
  navy: "#2E3A6B",
};

const F = {
  h: "'Cormorant Garamond', Georgia, serif",
  b: "'Nunito Sans', system-ui, sans-serif",
};

const LOGO = "https://maison-avril.fr/wp-content/uploads/2025/08/logo-maison-avril-cercle.png";

/* ═══ All Immofacile fields ═══ */
const FIELDS = [
  { k: "type_bien", l: "Type de bien", t: "select", o: ["Appartement", "Maison", "Studio", "Loft", "Duplex"], g: "Informations générales", a: "c" },
  { k: "transaction", l: "Transaction", t: "select", o: ["Vente", "Location"], g: "Informations générales", a: "c" },
  { k: "adresse", l: "Adresse", t: "text", g: "Localisation" },
  { k: "code_postal", l: "Code postal", t: "text", g: "Localisation" },
  { k: "ville", l: "Ville", t: "text", g: "Localisation", a: "c" },
  { k: "etage", l: "Étage", t: "text", g: "Localisation", a: "c" },
  { k: "nb_etages", l: "Nombre d'étages immeuble", t: "text", g: "Localisation" },
  { k: "dernier_etage", l: "Dernier étage", t: "bool", g: "Localisation" },
  { k: "surface", l: "Surface (m²)", t: "number", g: "Surfaces", a: "c" },
  { k: "surface_carrez", l: "Surface loi Carrez (m²)", t: "number", g: "Surfaces" },
  { k: "surface_sol", l: "Surface au sol (m²)", t: "number", g: "Surfaces" },
  { k: "nb_pieces", l: "Pièces", t: "number", g: "Intérieur", a: "c" },
  { k: "nb_chambres", l: "Chambres", t: "number", g: "Intérieur" },
  { k: "nb_wc", l: "WC", t: "number", g: "Intérieur" },
  { k: "cuisine", l: "Cuisine", t: "select", o: ["Aménagée/équipée", "Séparée", "Ouverte", "Kitchenette", "Américaine"], g: "Intérieur" },
  { k: "type_chauffage", l: "Type chauffage", t: "select", o: ["Individuel", "Collectif"], g: "Intérieur" },
  { k: "mode_chauffage", l: "Mode chauffage", t: "select", o: ["Gaz", "Electrique", "Fioul", "Bois", "Pompe à chaleur"], g: "Intérieur" },
  { k: "etat_interieur", l: "État intérieur", t: "select", o: ["Somptueux", "Très bon état", "Bon état", "À rafraîchir", "À rénover"], g: "Intérieur" },
  { k: "annee_construction", l: "Année construction", t: "text", g: "Extérieur & immeuble" },
  { k: "neuf_ancien", l: "Neuf / Ancien", t: "select", o: ["Neuf", "Ancien"], g: "Extérieur & immeuble" },
  { k: "standing", l: "Standing", t: "select", o: ["Luxe", "Très bon", "Bon", "Correct", "À revoir"], g: "Extérieur & immeuble" },
  { k: "etat_general", l: "État général", t: "select", o: ["Très bon état", "Bon état", "À rafraîchir", "À rénover"], g: "Extérieur & immeuble" },
  { k: "vis_a_vis", l: "Vis-à-vis", t: "bool", g: "Extérieur & immeuble" },
  { k: "ascenseur", l: "Ascenseur", t: "bool", g: "Équipements", a: "c" },
  { k: "cave", l: "Cave", t: "bool", g: "Équipements", a: "c" },
  { k: "balcon", l: "Balcon / Terrasse", t: "text", g: "Équipements" },
  { k: "parking", l: "Parking", t: "text", g: "Équipements" },
  { k: "gardien", l: "Gardien", t: "bool", g: "Équipements" },
  { k: "digicode", l: "Digicode / Interphone", t: "bool", g: "Équipements" },
  { k: "prix", l: "Prix (€)", t: "number", g: "Aspects financiers", a: "c" },
  { k: "prix_hors_hono", l: "Prix hors honoraires (€)", t: "number", g: "Aspects financiers" },
  { k: "honoraires", l: "Honoraires (% TTC)", t: "text", g: "Aspects financiers" },
  { k: "taxe_fonciere", l: "Taxe foncière (€)", t: "number", g: "Aspects financiers" },
  { k: "copropriete", l: "Bien en copropriété", t: "bool", g: "Copropriété", a: "l" },
  { k: "nb_lots", l: "Nb lots copropriété", t: "number", g: "Copropriété", a: "l" },
  { k: "nb_lots_hab", l: "Dont lots d'habitation", t: "number", g: "Copropriété" },
  { k: "charges_annuelles", l: "Charges annuelles (€)", t: "number", g: "Copropriété", a: "l" },
  { k: "procedures", l: "Procédures en cours", t: "select", o: ["Pas de procédure en cours", "Oui"], g: "Copropriété" },
  { k: "dpe", l: "DPE", t: "select", o: ["A", "B", "C", "D", "E", "F", "G"], g: "Diagnostics", a: "l" },
  { k: "dpe_valeur", l: "Valeur DPE (kWh/m²/an)", t: "number", g: "Diagnostics" },
  { k: "ges", l: "GES", t: "select", o: ["A", "B", "C", "D", "E", "F", "G"], g: "Diagnostics", a: "l" },
  { k: "ges_valeur", l: "Valeur GES (kg CO2/m²/an)", t: "number", g: "Diagnostics" },
  { k: "cout_energie", l: "Coût annuel énergie (€)", t: "number", g: "Diagnostics" },
  { k: "vue", l: "Vue", t: "text", g: "Notes agent" },
  { k: "orientation", l: "Orientation", t: "text", g: "Notes agent" },
  { k: "atouts", l: "Points forts (virgules)", t: "text", g: "Notes agent" },
  { k: "notes", l: "Notes libres", t: "textarea", g: "Notes agent" },
];

const GROUPS = [...new Set(FIELDS.map((f) => f.g))];

const emptyFields = () => {
  const o = {};
  FIELDS.forEach((f) => {
    o[f.k] = f.t === "bool" ? null : f.t === "number" ? null : "";
  });
  return o;
};

/* ═══ Prompts ═══ */
const P_EXTRACT = `Expert immobilier. Extrais les données d'une description brute dictée/tapée. Corrige les erreurs de dictée (ex: "système sol"→"système son", "parc et massif"→"parquet massif").
JSON valide uniquement, pas de backticks. Clés: ${FIELDS.map((f) => '"' + f.k + '"').join(",")}.
Booleans: true/false/null. Numbers: number/null. Strings: ""=inconnu. atouts=liste virgules.`;

const P_GENERATE = `Tu es le rédacteur de Maison Avril, agence indépendante au cœur du 9ème, 23 rue Condorcet.
Style: chaleureux, raffiné, ancré quartier. Commence SeLoger/Fiche par "Maison Avril vous propose..."
TOUJOURS un paragraphe quartier adapté à la rue (Martyrs, Montmartre, Cadet, Condorcet...).
LeBonCoin: ~120 mots, titre max 70 car. SeLoger: ~150 mots, structuré. Fiche: ~200 mots.
Mentions légales si dispo (honoraires, DPE, charges, copro).
JSON uniquement sans backticks:
{"leboncoin":{"titre":"","texte":""},"seloger":{"titre":"","texte":""},"fiche":{"titre":"","accroche":"","description":"","points_cles":[]}}`;

/* ═══ API call via serverless function ═══ */
async function callAPI(system, message) {
  const resp = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ system, message }),
  });
  const data = await resp.json();
  if (data.error) throw new Error(data.error);
  const cleaned = data.text.replace(/```json\s?|```/g, "").trim();
  return JSON.parse(cleaned);
}

/* ═══ Components ═══ */
function CopyBtn({ text }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text);
        setOk(true);
        setTimeout(() => setOk(false), 1500);
      }}
      style={{
        padding: "6px 16px",
        border: `1px solid ${C.border}`,
        borderRadius: 20,
        background: ok ? C.ok : "#fff",
        color: ok ? "#fff" : C.muted,
        cursor: "pointer",
        fontSize: 12,
        fontFamily: F.b,
        fontWeight: 600,
      }}
    >
      {ok ? "✓ Copié" : "Copier"}
    </button>
  );
}

function BoolToggle({ value, onChange }) {
  const opts = [
    { v: true, l: "Oui" },
    { v: false, l: "Non" },
    { v: null, l: "?" },
  ];
  return (
    <div style={{ display: "flex", gap: 3 }}>
      {opts.map((o) => (
        <button
          key={String(o.v)}
          onClick={() => onChange(o.v)}
          style={{
            padding: "5px 14px",
            border: `1.5px solid ${value === o.v ? C.accent : C.border}`,
            borderRadius: 20,
            background: value === o.v ? C.accentBg : "#fff",
            color: value === o.v ? C.accentDark : C.muted,
            fontSize: 13,
            cursor: "pointer",
            fontFamily: F.b,
            fontWeight: value === o.v ? 700 : 400,
          }}
        >
          {o.l}
        </button>
      ))}
    </div>
  );
}

function Stepper({ step }) {
  const steps = ["Décrivez", "Vérifiez", "Publiez"];
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
      {steps.map((s, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <div
              style={{
                width: 30, height: 30, borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13, fontWeight: 700, fontFamily: F.b,
                background: i + 1 <= step ? C.navy : "#fff",
                color: i + 1 <= step ? "#fff" : C.muted,
                border: `2px solid ${i + 1 <= step ? C.navy : C.border}`,
              }}
            >
              {i + 1}
            </div>
            <span style={{ fontSize: 13, fontWeight: i + 1 === step ? 700 : 400, color: i + 1 === step ? C.text : C.muted }}>
              {s}
            </span>
          </div>
          {i < 2 && (
            <div style={{ width: 32, height: 2, background: i + 1 < step ? C.navy : C.border, margin: "0 8px" }} />
          )}
        </div>
      ))}
    </div>
  );
}

function Annonce({ label, title, text }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <span style={{ fontSize: 11, color: C.muted, textTransform: "uppercase", letterSpacing: 2, fontWeight: 600 }}>{label}</span>
        <CopyBtn text={title + "\n\n" + text} />
      </div>
      <div style={{ background: C.subtle, padding: 18, borderRadius: 10, marginBottom: 12 }}>
        <div style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 5 }}>Titre</div>
        <div style={{ fontSize: 18, fontWeight: 600, fontFamily: F.h, lineHeight: 1.3 }}>{title}</div>
      </div>
      <div style={{ background: C.subtle, padding: 18, borderRadius: 10 }}>
        <div style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 5 }}>Description</div>
        <div style={{ fontSize: 14, lineHeight: 1.85, whiteSpace: "pre-wrap" }}>{text}</div>
      </div>
    </div>
  );
}

/* ═══ Main App ═══ */
export default function App() {
  const [step, setStep] = useState(1);
  const [input, setInput] = useState("");
  const [fields, setFields] = useState(emptyFields());
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [tab, setTab] = useState("leboncoin");

  const missing = useMemo(
    () =>
      FIELDS.filter((x) => x.a).filter((x) => {
        const v = fields[x.k];
        if (x.t === "bool") return v === null;
        if (x.t === "number") return v === null || v === "";
        return !v;
      }),
    [fields]
  );
  const legalMissing = missing.filter((x) => x.a === "l");
  const commercialMissing = missing.filter((x) => x.a === "c");

  const updateField = (k, v) => setFields((prev) => ({ ...prev, [k]: v }));

  const doExtract = async () => {
    if (!input.trim() || loading) return;
    setLoading(true);
    setErr(null);
    try {
      const extracted = await callAPI(P_EXTRACT, input.trim());
      const merged = { ...emptyFields() };
      Object.keys(extracted).forEach((k) => {
        if (k in merged && extracted[k] !== null && extracted[k] !== "") merged[k] = extracted[k];
      });
      setFields(merged);
      setStep(2);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const doGenerate = async () => {
    if (loading) return;
    setLoading(true);
    setErr(null);
    try {
      const generated = await callAPI(P_GENERATE, JSON.stringify(fields, null, 2));
      setResult(generated);
      setTab("leboncoin");
      setStep(3);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStep(1);
    setInput("");
    setFields(emptyFields());
    setResult(null);
    setErr(null);
  };

  const renderFieldInput = (f) => {
    const val = fields[f.k];
    const baseStyle = {
      width: "100%", padding: "8px 11px", border: `1.5px solid ${C.border}`,
      borderRadius: 8, fontSize: 14, fontFamily: F.b, background: "#fff",
      color: C.text, boxSizing: "border-box", outline: "none",
    };

    if (f.t === "bool") return <BoolToggle value={val} onChange={(v) => updateField(f.k, v)} />;
    if (f.t === "select") {
      return (
        <select value={val || ""} onChange={(e) => updateField(f.k, e.target.value)} style={{ ...baseStyle, cursor: "pointer" }}>
          <option value="">—</option>
          {f.o.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      );
    }
    if (f.t === "textarea") {
      return <textarea value={val || ""} onChange={(e) => updateField(f.k, e.target.value)} rows={2} style={{ ...baseStyle, resize: "vertical" }} />;
    }
    return (
      <input
        type={f.t === "number" ? "number" : "text"}
        value={val ?? ""}
        onChange={(e) => updateField(f.k, f.t === "number" ? (e.target.value ? Number(e.target.value) : null) : e.target.value)}
        style={baseStyle}
      />
    );
  };

  /* ═══ Fiche Commerciale ═══ */
  const FicheCommerciale = () => {
    const Row = ({ l, v }) => {
      if (!v && v !== false) return null;
      return (
        <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: `1px solid ${C.border}`, fontSize: 13 }}>
          <span style={{ color: C.muted }}>{l}</span>
          <span style={{ fontWeight: 500, textAlign: "right" }}>{typeof v === "boolean" ? (v ? "Oui" : "Non") : v}</span>
        </div>
      );
    };
    const Hdr = ({ children }) => (
      <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.accent, marginTop: 16, marginBottom: 8, paddingBottom: 4, borderBottom: `2px solid ${C.accent}` }}>
        {children}
      </div>
    );

    const f = fields;

    return (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <span style={{ fontSize: 11, color: C.muted, textTransform: "uppercase", letterSpacing: 2, fontWeight: 600 }}>Fiche commerciale</span>
          <button onClick={() => window.print()} style={{ padding: "6px 16px", border: `1px solid ${C.border}`, borderRadius: 20, background: "#fff", color: C.muted, cursor: "pointer", fontSize: 12, fontFamily: F.b, fontWeight: 600 }}>
            Imprimer / PDF
          </button>
        </div>

        {/* Cover */}
        <div style={{ background: C.accent, color: "#fff", padding: 24, borderRadius: "12px 12px 0 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <img src={LOGO} style={{ width: 36, height: 36, borderRadius: "50%" }} alt="Maison Avril" />
            <div>
              <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: 2, opacity: 0.7 }}>Dossier personnel</div>
              <div style={{ fontSize: 11, fontWeight: 600 }}>Fiche commerciale</div>
            </div>
          </div>
          <div style={{ fontFamily: F.h, fontSize: 22, fontWeight: 600, lineHeight: 1.3 }}>
            {f.nb_pieces ? f.nb_pieces + " PIÈCES" : "BIEN"}
            {f.adresse ? " – " + f.adresse.toUpperCase() : ""}
            {f.ville ? " – " + f.ville.toUpperCase() : ""}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 14, fontSize: 14 }}>
            {f.surface && <span>{f.surface} m²</span>}
            {f.nb_chambres && <span>{f.nb_chambres} chambre(s)</span>}
            {f.prix && <span style={{ fontWeight: 700, fontSize: 18 }}>{Number(f.prix).toLocaleString("fr-FR")} €</span>}
          </div>
          {f.honoraires && <div style={{ fontSize: 11, marginTop: 8, opacity: 0.85 }}>Honoraires : {f.honoraires} à la charge de l'acquéreur</div>}
        </div>

        {/* Description */}
        {result?.fiche?.description && (
          <div style={{ background: "#fff", padding: "18px 24px", borderTop: `1px solid ${C.border}` }}>
            <div style={{ fontStyle: "italic", fontSize: 14, lineHeight: 1.85, whiteSpace: "pre-wrap", color: C.text }}>
              « {result.fiche.description} »
            </div>
          </div>
        )}

        {/* Caractéristiques — 2 columns */}
        <div style={{ background: "#fff", padding: "12px 24px 20px", borderTop: `1px solid ${C.border}` }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
            <div>
              <Hdr>Informations générales</Hdr>
              <Row l="Type" v={f.type_bien} />
              <Row l="Transaction" v={f.transaction} />
              <Hdr>Localisation</Hdr>
              <Row l="Adresse" v={f.adresse} />
              <Row l="Code postal" v={f.code_postal} />
              <Row l="Ville" v={f.ville} />
              <Row l="Étage" v={f.etage} />
              <Row l="Nb étages" v={f.nb_etages} />
              <Row l="Dernier étage" v={f.dernier_etage} />
              <Hdr>Aspects financiers</Hdr>
              <Row l="Prix" v={f.prix ? Number(f.prix).toLocaleString("fr-FR") + " €" : null} />
              <Row l="Prix hors hono" v={f.prix_hors_hono ? Number(f.prix_hors_hono).toLocaleString("fr-FR") + " €" : null} />
              <Row l="Honoraires" v={f.honoraires} />
              <Row l="Taxe foncière" v={f.taxe_fonciere ? f.taxe_fonciere + " €" : null} />
              <Hdr>Copropriété</Hdr>
              <Row l="Copropriété" v={f.copropriete} />
              <Row l="Nb lots" v={f.nb_lots} />
              <Row l="Lots habitation" v={f.nb_lots_hab} />
              <Row l="Charges annuelles" v={f.charges_annuelles ? f.charges_annuelles + " €" : null} />
              <Row l="Procédures" v={f.procedures} />
              <Hdr>Surfaces</Hdr>
              <Row l="Surface" v={f.surface ? f.surface + " m²" : null} />
              <Row l="Surface Carrez" v={f.surface_carrez ? f.surface_carrez + " m²" : null} />
              <Row l="Surface au sol" v={f.surface_sol ? f.surface_sol + " m²" : null} />
            </div>
            <div>
              <Hdr>Extérieur</Hdr>
              <Row l="Année construction" v={f.annee_construction} />
              <Row l="Neuf/Ancien" v={f.neuf_ancien} />
              <Row l="Standing" v={f.standing} />
              <Row l="État général" v={f.etat_general} />
              <Row l="Vis-à-vis" v={f.vis_a_vis} />
              <Hdr>Intérieur</Hdr>
              <Row l="Pièces" v={f.nb_pieces} />
              <Row l="Chambres" v={f.nb_chambres} />
              <Row l="WC" v={f.nb_wc} />
              <Row l="Cuisine" v={f.cuisine} />
              <Row l="Type chauffage" v={f.type_chauffage} />
              <Row l="Mode chauffage" v={f.mode_chauffage} />
              <Row l="État intérieur" v={f.etat_interieur} />
              <Hdr>Équipements</Hdr>
              <Row l="Ascenseur" v={f.ascenseur} />
              <Row l="Cave" v={f.cave} />
              <Row l="Balcon/Terrasse" v={f.balcon} />
              <Row l="Parking" v={f.parking} />
              <Row l="Gardien" v={f.gardien} />
              <Hdr>Diagnostics</Hdr>
              <Row l="DPE" v={f.dpe ? f.dpe + (f.dpe_valeur ? " – " + f.dpe_valeur + " kWh/m²/an" : "") : ""} />
              <Row l="GES" v={f.ges ? f.ges + (f.ges_valeur ? " – " + f.ges_valeur + " kg CO2/m²/an" : "") : ""} />
              <Row l="Coût énergie annuel" v={f.cout_energie ? f.cout_energie + " €" : null} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ background: C.subtle, padding: "14px 24px", borderRadius: "0 0 12px 12px", borderTop: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: C.muted }}>
          <div><strong style={{ color: C.text }}>MME Aurélie LANGUEDOC</strong><br />06 29 32 20 24 — contact@maison-avril.fr</div>
          <div style={{ textAlign: "right" }}><strong style={{ color: C.text }}>MAISON AVRIL</strong><br />23 rue Condorcet, 75009 Paris</div>
        </div>
      </div>
    );
  };

  const TABS = [
    { id: "leboncoin", l: "LeBonCoin" },
    { id: "seloger", l: "SeLoger" },
    { id: "fiche_com", l: "Fiche commerciale" },
    { id: "fiche_red", l: "Texte rédactionnel" },
  ];

  return (
    <div style={{ fontFamily: F.b, background: C.bg, minHeight: "100vh", color: C.text, padding: "0 16px" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Nunito+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 720, margin: "0 auto", paddingTop: 28 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <img src={LOGO} alt="Maison Avril" style={{ width: 52, height: 52, borderRadius: "50%", marginBottom: 8 }} />
          <h1 style={{ fontFamily: F.h, fontSize: 28, fontWeight: 600, margin: 0, letterSpacing: 0.5 }}>Assistant Annonces</h1>
          <p style={{ color: C.muted, fontSize: 13, marginTop: 4 }}>Décrivez un bien, vérifiez, publiez.</p>
        </div>

        <Stepper step={step} />

        {/* ══ STEP 1: DESCRIBE ══ */}
        {step === 1 && (
          <div>
            <div style={{ padding: "12px 16px", background: C.accentBg, borderRadius: 10, marginBottom: 16, fontSize: 13, color: C.accentDark, lineHeight: 1.6, border: `1px solid ${C.border}` }}>
              Décrivez le bien naturellement — l'assistant comprend les approximations et corrige les erreurs de dictée.
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={7}
              placeholder="Ex: Deux pièces rue Condorcet 9ème, dernier étage avec ascenseur, 31m² carrez, entièrement rénové, cuisine équipée, chambre, salle d'eau, WC séparé, mezzanine, vue Sacré-Cœur, cave, DPE E, 415 000€ honoraires 4.27%, charges 1095€/an, copro 13 lots..."
              style={{ width: "100%", padding: 16, fontSize: 15, lineHeight: 1.7, fontFamily: F.b, border: `2px solid ${C.border}`, borderRadius: 12, background: "#fff", color: C.text, resize: "vertical", boxSizing: "border-box", outline: "none" }}
            />
            <button
              onClick={doExtract}
              disabled={!input.trim() || loading}
              style={{
                width: "100%", padding: 15, marginTop: 14, border: "none", borderRadius: 10,
                cursor: input.trim() && !loading ? "pointer" : "not-allowed",
                background: input.trim() && !loading ? C.navy : C.border,
                color: input.trim() && !loading ? "#fff" : C.muted,
                fontSize: 15, fontWeight: 700, fontFamily: F.b, letterSpacing: 1, textTransform: "uppercase",
              }}
            >
              {loading ? "Analyse en cours…" : "Analyser la description →"}
            </button>
          </div>
        )}

        {/* ══ STEP 2: VERIFY ══ */}
        {step === 2 && (
          <div>
            {legalMissing.length > 0 && (
              <div style={{ padding: "11px 16px", background: C.legalBg, border: `1px solid ${C.legalBorder}`, borderRadius: 10, marginBottom: 8, fontSize: 13, color: C.legal, lineHeight: 1.5 }}>
                <strong>⚠ Mentions légales manquantes :</strong> {legalMissing.map((f) => f.l).join(", ")}
              </div>
            )}
            {commercialMissing.length > 0 && (
              <div style={{ padding: "11px 16px", background: C.warnBg, border: `1px solid ${C.warnBorder}`, borderRadius: 10, marginBottom: 8, fontSize: 13, color: "#8B6914", lineHeight: 1.5 }}>
                <strong>Infos manquantes :</strong> {commercialMissing.map((f) => f.l).join(", ")}
              </div>
            )}
            {missing.length === 0 && (
              <div style={{ padding: "11px 16px", background: "#F0FAF2", border: "1px solid #BFE5C7", borderRadius: 10, marginBottom: 8, fontSize: 13, color: C.ok }}>
                ✓ Toutes les informations clés sont renseignées
              </div>
            )}

            {GROUPS.map((group) => (
              <div key={group} style={{ background: "#fff", borderRadius: 10, border: `1px solid ${C.border}`, marginBottom: 8, overflow: "hidden" }}>
                <div style={{ padding: "8px 16px", background: C.subtle, borderBottom: `1px solid ${C.border}` }}>
                  <span style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.accent }}>{group}</span>
                </div>
                <div style={{ padding: "8px 16px" }}>
                  {FIELDS.filter((x) => x.g === group).map((f) => {
                    const isMissing = f.a && missing.some((m) => m.k === f.k);
                    const isLegal = f.a === "l" && isMissing;
                    return (
                      <div key={f.k} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "6px 0 6px 8px", borderLeft: `3px solid ${isMissing ? (isLegal ? C.legal : C.warn) : "transparent"}`, marginBottom: 1 }}>
                        <label style={{ fontSize: 13, color: C.text, minWidth: 140, flexShrink: 0 }}>
                          {f.l}
                          {isMissing && <span style={{ color: isLegal ? C.legal : C.warn, marginLeft: 4, fontSize: 10 }}>●</span>}
                        </label>
                        <div style={{ flex: 1, maxWidth: 220 }}>{renderFieldInput(f)}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              <button onClick={() => setStep(1)} style={{ flex: 1, padding: 13, border: `2px solid ${C.border}`, borderRadius: 10, background: "#fff", color: C.text, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: F.b }}>
                ← Modifier
              </button>
              <button
                onClick={doGenerate}
                disabled={loading}
                style={{
                  flex: 1.5, padding: 13, border: "none", borderRadius: 10,
                  background: C.navy, color: "#fff",
                  fontSize: 14, fontWeight: 700, cursor: loading ? "wait" : "pointer",
                  fontFamily: F.b, letterSpacing: 1, textTransform: "uppercase",
                }}
              >
                {loading ? "Rédaction…" : "Générer les annonces →"}
              </button>
            </div>
          </div>
        )}

        {/* ══ STEP 3: PUBLISH ══ */}
        {step === 3 && result && (
          <div>
            <div style={{ display: "flex", gap: 3, marginBottom: 20, background: C.subtle, padding: 3, borderRadius: 10, overflow: "auto" }}>
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  style={{
                    flex: 1, padding: "9px 8px", border: "none", borderRadius: 8,
                    background: tab === t.id ? "#fff" : "transparent",
                    color: tab === t.id ? C.text : C.muted,
                    fontWeight: tab === t.id ? 700 : 400,
                    fontSize: 12, cursor: "pointer", fontFamily: F.b, whiteSpace: "nowrap",
                    boxShadow: tab === t.id ? "0 1px 4px rgba(0,0,0,.06)" : "none",
                  }}
                >
                  {t.l}
                </button>
              ))}
            </div>

            <div style={{ background: "#fff", padding: 24, borderRadius: 14, boxShadow: "0 1px 4px rgba(0,0,0,.04)", minHeight: 250 }}>
              {tab === "leboncoin" && result.leboncoin && (
                <Annonce label="Annonce LeBonCoin" title={result.leboncoin.titre} text={result.leboncoin.texte} />
              )}
              {tab === "seloger" && result.seloger && (
                <Annonce label="Annonce SeLoger" title={result.seloger.titre} text={result.seloger.texte} />
              )}
              {tab === "fiche_com" && <FicheCommerciale />}
              {tab === "fiche_red" && result.fiche && (
                <div>
                  <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}>
                    <CopyBtn text={`${result.fiche.titre}\n\n${result.fiche.accroche}\n\n${result.fiche.description}\n\n${(result.fiche.points_cles || []).map((p) => "• " + p).join("\n")}`} />
                  </div>
                  <div style={{ fontFamily: F.h, fontSize: 20, fontWeight: 600, marginBottom: 8 }}>{result.fiche.titre}</div>
                  {result.fiche.accroche && <div style={{ fontStyle: "italic", color: C.muted, fontSize: 14, marginBottom: 16, lineHeight: 1.6 }}>{result.fiche.accroche}</div>}
                  <div style={{ fontSize: 14, lineHeight: 1.85, whiteSpace: "pre-wrap", marginBottom: 16 }}>{result.fiche.description}</div>
                  {result.fiche.points_cles?.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {result.fiche.points_cles.map((p, i) => (
                        <span key={i} style={{ background: C.accentBg, padding: "5px 14px", borderRadius: 20, fontSize: 12, border: `1px solid ${C.border}`, color: C.accentDark }}>✦ {p}</span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 16, marginBottom: 32 }}>
              <button onClick={reset} style={{ flex: 1, padding: 13, border: `2px solid ${C.border}`, borderRadius: 10, background: "#fff", color: C.text, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: F.b }}>
                ← Nouveau bien
              </button>
              <button
                onClick={() => { setStep(2); setResult(null); }}
                style={{ flex: 1, padding: 13, border: `2px solid ${C.accent}`, borderRadius: 10, background: C.accentBg, color: C.accentDark, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: F.b }}
              >
                Modifier les données
              </button>
            </div>
          </div>
        )}

        {err && (
          <div style={{ marginTop: 14, padding: "12px 16px", borderRadius: 10, background: C.legalBg, border: `1px solid ${C.legalBorder}`, color: C.legal, fontSize: 13 }}>
            {err}
          </div>
        )}

        <div style={{ textAlign: "center", padding: "20px 0 32px" }}>
          <div style={{ fontSize: 10, color: C.muted, letterSpacing: 1, textTransform: "uppercase" }}>
            Maison Avril — 23 rue Condorcet, 75009 Paris — 01 44 63 52 52
          </div>
        </div>
      </div>
    </div>
  );
}
