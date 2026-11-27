// Deelafbeelding (1200x630) voor thema's en onderdelen, gegenereerd bij de build met next/og. Zelfde scoretaal als op de
// site: de meter met vier stappen en het label, geen puntentotaal.
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

export function ogKaart({ boven, titel, onder, stap, label }: { boven: string; titel: string; onder?: string; stap?: number; label?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f1f4fa", color: "#111827" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 30, color: "#1d4f91", fontWeight: 700 }}>{boven}</div>
          <div style={{ fontSize: titel.length > 45 ? 58 : 68, fontWeight: 700, lineHeight: 1.1 }}>{titel}</div>
          {onder ? <div style={{ fontSize: 30, color: "#334155", lineHeight: 1.3 }}>{onder}</div> : null}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {stap != null && label ? (
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ display: "flex", gap: 8 }}>
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} style={{ width: 56, height: 18, borderRadius: 4, background: i <= stap ? "#1d4f91" : "#d2dbea" }} />
                ))}
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>{label}</div>
            </div>
          ) : (
            <div style={{ display: "flex" }} />
          )}
          <div style={{ fontSize: 30, fontWeight: 700, color: "#334155" }}>PolitiekCorrect.com</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
