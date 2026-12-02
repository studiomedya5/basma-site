// Décor Hiver 2027 — neige qui tombe doucement, flocons suspendus, halo givré
// Remplace l'ancien décor Été. Palette dorée de la marque conservée,
// avec une touche bleu-gris glacé. Animations légères (transform/opacity
// uniquement) pour rester fluide dans le navigateur Facebook/Instagram.

// Flocons qui tombent : position horizontale, taille, durée, délai, couleur
const FLAKES = [
  { left: "3%",  size: 10, dur: 14, delay: 0,    sway: 18, gold: true  },
  { left: "9%",  size: 6,  dur: 11, delay: 3.5,  sway: 12, gold: false },
  { left: "15%", size: 8,  dur: 16, delay: 7,    sway: 22, gold: false },
  { left: "21%", size: 12, dur: 13, delay: 1.5,  sway: 16, gold: true  },
  { left: "27%", size: 5,  dur: 10, delay: 5,    sway: 10, gold: false },
  { left: "33%", size: 9,  dur: 15, delay: 9,    sway: 20, gold: false },
  { left: "39%", size: 7,  dur: 12, delay: 2.5,  sway: 14, gold: true  },
  { left: "45%", size: 11, dur: 17, delay: 6,    sway: 24, gold: false },
  { left: "51%", size: 6,  dur: 11, delay: 10,   sway: 12, gold: false },
  { left: "57%", size: 9,  dur: 14, delay: 0.8,  sway: 18, gold: true  },
  { left: "63%", size: 5,  dur: 10, delay: 4.2,  sway: 10, gold: false },
  { left: "69%", size: 10, dur: 16, delay: 8,    sway: 22, gold: false },
  { left: "75%", size: 7,  dur: 12, delay: 2,    sway: 14, gold: true  },
  { left: "81%", size: 12, dur: 18, delay: 5.5,  sway: 26, gold: false },
  { left: "87%", size: 6,  dur: 11, delay: 9.5,  sway: 12, gold: false },
  { left: "93%", size: 9,  dur: 15, delay: 1,    sway: 18, gold: true  },
  { left: "97%", size: 5,  dur: 10, delay: 6.5,  sway: 10, gold: false },
  { left: "48%", size: 8,  dur: 13, delay: 11,   sway: 16, gold: true  },
];

// Couleurs : doré de la marque + bleu-gris givré (visible sur le fond crème)
const GOLD = "#C8956C";
const ICE  = "#9FB3C2";

// Flocon de neige à 6 branches (dessin vectoriel fin)
function Snowflake({ size, color, stroke = 1.6 }) {
  const branches = [0, 60, 120, 180, 240, 300];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={stroke} strokeLinecap="round">
      {branches.map((a) => (
        <g key={a} transform={`rotate(${a} 12 12)`}>
          <line x1="12" y1="12" x2="12" y2="2" />
          <line x1="12" y1="5.5" x2="9.6" y2="3.6" />
          <line x1="12" y1="5.5" x2="14.4" y2="3.6" />
        </g>
      ))}
    </svg>
  );
}

// Grand flocon ornemental (remplace le soleil de l'été)
function BigFlake() {
  const branches = [0, 60, 120, 180, 240, 300];
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" strokeLinecap="round">
      <circle cx="32" cy="32" r="5" fill={GOLD} opacity="0.75" />
      <circle cx="32" cy="32" r="13" stroke={GOLD} strokeWidth="0.8" opacity="0.3" />
      {branches.map((a) => (
        <g key={a} transform={`rotate(${a} 32 32)`} stroke={GOLD} opacity="0.8">
          <line x1="32" y1="26" x2="32" y2="3" strokeWidth="1.6" />
          <line x1="32" y1="12" x2="26.5" y2="7" strokeWidth="1.3" />
          <line x1="32" y1="12" x2="37.5" y2="7" strokeWidth="1.3" />
          <line x1="32" y1="19" x2="28" y2="15.5" strokeWidth="1.1" />
          <line x1="32" y1="19" x2="36" y2="15.5" strokeWidth="1.1" />
        </g>
      ))}
    </svg>
  );
}

// Ornement suspendu : fil doré + flocon (remplace les branches végétales)
function HangingFlake({ length, size }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 1, height: length, background: `linear-gradient(${GOLD}00, ${GOLD})`, opacity: 0.6 }} />
      <div style={{ marginTop: -2 }}>
        <Snowflake size={size} color={GOLD} stroke={1.3} />
      </div>
    </div>
  );
}

export default function WinterDecor() {
  return (
    <div className="winter-decor" aria-hidden="true" style={{
      position: "fixed", inset: 0, pointerEvents: "none",
      zIndex: 0, overflow: "hidden",
    }}>

      {/* ── Motif géométrique subtil (texture de marque) ── */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cg fill='none' stroke='rgba(159,179,194,0.07)' strokeWidth='0.8'%3E%3Cpolygon points='30,2 58,16 58,44 30,58 2,44 2,16'/%3E%3Cpolygon points='30,10 50,20 50,40 30,50 10,40 10,20'/%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: "60px 60px",
      }} />

      {/* ── Halo givré en haut ── */}
      <div style={{
        position: "absolute", top: "-14%", right: "6%",
        width: 340, height: 340, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(159,179,194,0.16) 0%, transparent 70%)",
      }} />
      <div style={{
        position: "absolute", bottom: "-18%", left: "-6%",
        width: 380, height: 380, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)",
      }} />

      {/* ── Neige qui tombe ── */}
      {FLAKES.map((f, i) => (
        <div key={i} className="winter-flake" style={{
          position: "absolute", top: -20, left: f.left,
          "--sway": `${f.sway}px`,
          animation: `snowFall ${f.dur}s linear ${f.delay}s infinite`,
          opacity: 0,
        }}>
          <Snowflake size={f.size} color={f.gold ? GOLD : ICE} />
        </div>
      ))}

      {/* ── Grand flocon en haut à droite (rotation lente) ── */}
      <div className="winter-bigflake" style={{
        position: "absolute", top: 120, right: 60,
        animation: "flakeSpin 40s linear infinite",
        opacity: 0.8,
      }}>
        <BigFlake />
      </div>

      {/* ── Flocons suspendus aux coins ── */}
      <div style={{
        position: "absolute", top: 0, left: 26,
        animation: "swingL 5s ease-in-out infinite",
        transformOrigin: "top center", opacity: 0.75,
      }}>
        <HangingFlake length={58} size={20} />
      </div>
      <div style={{
        position: "absolute", top: 0, left: 58,
        animation: "swingR 6s ease-in-out infinite",
        transformOrigin: "top center", opacity: 0.55,
      }}>
        <HangingFlake length={34} size={13} />
      </div>
      <div style={{
        position: "absolute", top: 0, right: 112,
        animation: "swingR 5.5s ease-in-out infinite",
        transformOrigin: "top center", opacity: 0.7,
      }}>
        <HangingFlake length={46} size={16} />
      </div>

      {/* ── Bande givrée en bas ── */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 3,
        background: "linear-gradient(to right, transparent, rgba(159,179,194,0.35), rgba(200,149,108,0.5), rgba(159,179,194,0.35), transparent)",
      }} />
    </div>
  );
}
