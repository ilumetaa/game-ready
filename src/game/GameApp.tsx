import { useEffect, useRef, useState } from "react";
import "./smashdown.css";
import "./pixel-menu.css";
import "./inventory.css";
import "./multiplayer.css";
import { SMASHDOWN_MARKUP } from "./markup";
import { decorateMapButtons, decorateMenu, installPixelTextures } from "./pixelMenu";

let mounted = false;

function safely(step: () => void) {
  try {
    step();
  } catch (error) {
    console.warn("SMASHDOWN menu decoration skipped:", error);
  }
}

export default function GameApp() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState<string | null>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || mounted) return;
    mounted = true;
    safely(installPixelTextures);
    element.innerHTML = SMASHDOWN_MARKUP;
    safely(decorateMenu);
    void import("./smashdown")
      .then(({ bootSmashdown }) => {
        bootSmashdown();
        safely(decorateMapButtons);
      })
      .catch((error: unknown) => {
        console.error(error);
        safely(decorateMapButtons);
        setFailed(error instanceof Error ? error.message : String(error));
      });
  }, []);

  return (
    <>
      <div ref={containerRef} style={{ position: "fixed", inset: 0 }} />
      {failed ? (
        <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", background: "#0b0c11", padding: 24, fontFamily: '"Press Start 2P", monospace' }}>
          <div style={{ maxWidth: 440, textAlign: "center", color: "#f2f4f8" }}>
            <h1 style={{ fontSize: 16, color: "#ff8a3c" }}>SMASHDOWN FAILED TO START</h1>
            <p style={{ marginTop: 16, fontSize: 10, lineHeight: 1.8, color: "#8a93a6" }}>
              This game needs WebGL. Enable hardware acceleration or try another browser, then reload.
            </p>
            <p style={{ marginTop: 16, fontSize: 8, lineHeight: 1.8, color: "#8a93a6", wordBreak: "break-word" }}>{failed}</p>
            <button type="button" onClick={() => window.location.reload()} style={{ marginTop: 24, border: "2px solid #444", background: "#0b0c11", padding: "12px 20px", fontSize: 10, color: "#f2f4f8", cursor: "pointer", fontFamily: "inherit" }}>
              RELOAD
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
