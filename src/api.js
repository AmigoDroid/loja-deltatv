import { MOCK } from "./mock.js";
// Comunicação simples com o backend: só leitura, sem login. Sem VITE_API_URL a loja mostra os dados de exemplo (mock).
const API = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
export const usingMock = !API;
let cache = null;
export async function loadApps() {
  if (usingMock) return MOCK.apps;
  if (cache && Date.now() - cache.at < 30_000) return cache.apps;
  const r = await fetch(`${API}/api/v1/store/apps`, { headers: { Accept: "application/json" } });
  if (!r.ok) throw new Error("A loja está fora do ar agora. Tente de novo em instantes.");
  const data = await r.json();
  cache = { at: Date.now(), apps: data.apps || [] };
  return cache.apps;
}
