
import { useEffect } from "react";

declare global {
  interface Window {
    VLibras?: {
      Widget: new (options: {
        rootPath: string;
        avatar?: string;
        position?: string;
      }) => unknown;
    };
    __vlibrasInitialized?: boolean;
  }
}

let vlibrasPromise: Promise<void> | null = null;

function loadVLibras(): Promise<void> {
  if (window.VLibras?.Widget) {
    return Promise.resolve();
  }

  if (vlibrasPromise) {
    return vlibrasPromise;
  }

  vlibrasPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");

    script.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
    script.async = true;

    script.onload = () => resolve();
    script.onerror = () => {
      vlibrasPromise = null;
      reject(new Error("Não foi possível carregar o VLibras."));
    };

    document.body.appendChild(script);
  });

  return vlibrasPromise;
}

export default function VLibras() {
  useEffect(() => {
    loadVLibras()
      .then(() => {
        if (
          window.VLibras?.Widget &&
          !window.__vlibrasInitialized
        ) {
          new window.VLibras.Widget({
            rootPath: "https://vlibras.gov.br/app",
            avatar: "icaro",
            position: "R",
          });

          window.__vlibrasInitialized = true;
        }
      })
      .catch(console.error);
  }, []);

  return (
    <div vw="true" className="enabled">
      <div vw-access-button="true" className="active" />
      <div vw-plugin-wrapper="true">
        <div className="vw-plugin-top-wrapper" />
      </div>
    </div>
  );
}
