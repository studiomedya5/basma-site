import { useLang } from "../context/LangContext";

export const ANNOUNCE_H = 36;

export default function AnnouncementBar({ text }) {
  const { t } = useLang();
  const ticker = text || t("ticker");
  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1001,
      height: ANNOUNCE_H, background: "#C9A84C", overflow: "hidden",
      display: "flex", alignItems: "center",
    }}>
      {/* Deux copies identiques côte à côte, largeur = contenu : le défilement
          boucle sans que le texte se chevauche, même sur petit écran */}
      <div style={{ display: "flex", width: "max-content", animation: "ticker 32s linear infinite" }}>
        {[0, 1].map((n) => (
          <span key={n} style={{
            flex: "none", display: "inline-block", whiteSpace: "nowrap",
            fontFamily: "'Jost',sans-serif", fontSize: 12, color: "white",
            letterSpacing: "0.5px", padding: "0 60px",
          }}>
            {ticker}
          </span>
        ))}
      </div>
    </div>
  );
}
