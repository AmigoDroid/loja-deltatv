// Dados de exemplo da loja: usados quando VITE_API_URL não está definido (.env). Mesmo formato de /api/v1/store/apps.
const desc = "O Delta TV reúne canais ao vivo, filmes e séries em um só lugar, com a mesma experiência em todos os seus aparelhos.\n\n• Tela inicial inteligente com destaques, lançamentos e recomendações\n• Busca rápida em canais, filmes e séries\n• Continuar assistindo e favoritos\n• Troca automática de servidor se o canal cair\n• Conexão por QR Code, sem digitar nada";
const shots = ["/mock/shot1.webp", "/mock/shot2.webp", "/mock/shot3.webp", "/mock/shot4.webp", "/mock/shot5.webp"];
const app = (o) => ({ iconUrl: "/mock/icon.webp", screenshots: shots, description: desc, changelog: "", requirements: "", downloaderCode: null, featured: false, downloads: 0, hosted: true, publishedAt: "2026-12-18T12:00:00Z", updatedAt: "2026-12-18T12:00:00Z", ...o });
export const MOCK = {
  apps: [
    app({ id: "m1", slug: "delta-tv-android-tv", name: "Delta TV", platform: "androidtv", platformLabel: "Android TV", version: "0.47", summary: "Feito para a TV: controle remoto, tela grande e abertura rápida dos canais", downloadUrl: "#", fileSize: 5_900_000, fileExt: "apk", downloaderCode: "123456", featured: true, downloads: 18452, changelog: "Abertura dos canais mais rápida\nNovas recomendações na tela inicial" }),
    app({ id: "m2", slug: "delta-tv-android", name: "Delta TV", platform: "android", platformLabel: "Android", version: "0.47", summary: "Canais, filmes e séries no celular e no tablet", downloadUrl: "#", fileSize: 5_900_000, fileExt: "apk", downloads: 9321 }),
    app({ id: "m3", slug: "delta-tv-linux", name: "Delta TV", platform: "linux", platformLabel: "Linux", version: "1.2.2", summary: "O app completo para Ubuntu e derivados, com o player mais rápido", downloadUrl: "#", fileSize: 93_857_000, fileExt: "deb", requirements: "Ubuntu 22.04 ou mais novo, 64 bits", downloads: 1204, changelog: "Tela inicial sem piscar\nCanais abrem mais rápido\nBusca em todas as pastas" }),
    app({ id: "m4", slug: "delta-tv-fire-tv", name: "Delta TV", platform: "firetv", platformLabel: "Fire TV", version: "0.47", summary: "Para Fire TV Stick e TVs com Fire OS", downloadUrl: "#", fileSize: 5_900_000, fileExt: "apk", downloaderCode: "123456", downloads: 4410 }),
    app({ id: "m5", slug: "delta-tv-web", name: "Delta TV Web", platform: "web", platformLabel: "Web", version: null, summary: "Assista direto no navegador, sem instalar nada", downloadUrl: "#", fileSize: null, fileExt: null, hosted: false, downloads: 2210, screenshots: shots.slice(0, 2) }),
  ],
};
