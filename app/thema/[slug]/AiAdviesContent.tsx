"use client";

import { useState } from "react";

export default function AiAdviesContent({ advies }: { advies: string }) {
  const [uitgeklapt, setUitgeklapt] = useState(false);

  return (
    <div>
      <p
        className="text-base leading-relaxed"
        style={{
          color: "var(--muted)",
          whiteSpace: "pre-line",
          overflow: "hidden",
          display: uitgeklapt ? "block" : "-webkit-box",
          WebkitLineClamp: uitgeklapt ? "unset" : 5,
          WebkitBoxOrient: "vertical",
        }}
      >
        {advies}
      </p>

      <button
        type="button"
        onClick={() => setUitgeklapt((v) => !v)}
        className="mt-3 text-sm font-semibold underline underline-offset-4"
        style={{ color: "var(--foreground)" }}
      >
        {uitgeklapt ? "Lees minder" : "Lees meer"}
      </button>
    </div>
  );
}
