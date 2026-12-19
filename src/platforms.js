// Sistemas da loja: nome, ícone (SVG 24x24) e como instalar. A ordem é a dos filtros.
export const PLATFORMS = {
  android: { label: "Android", short: "Android", icon: "M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.637.637 0 00-.83.22l-1.88 3.24a11.43 11.43 0 00-8.94 0L5.65 5.67a.643.643 0 00-.87-.2c-.28.18-.37.54-.22.83L6.4 9.48A10.78 10.78 0 001 18h22a10.78 10.78 0 00-5.4-8.52zM7 15.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zm10 0a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z" },
  androidtv: { label: "Android TV", short: "Android TV", icon: "M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z" },
  firetv: { label: "Fire TV", short: "Fire TV", icon: "M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" },
  linux: { label: "Linux", short: "Linux", icon: "M12 2c-2.2 0-3.5 1.9-3.5 4.4 0 1.3.3 2.3-.5 3.6-.9 1.5-2.6 3.3-2.6 5.8 0 .8.2 1.4.5 2-1 .4-1.9 1-1.9 1.9 0 1.2 1.6 1.4 2.8 1.6 1.1.2 2 .9 3 .9.8 0 1.4-.4 1.9-.9h.6c.5.5 1.1.9 1.9.9 1 0 1.9-.7 3-.9 1.2-.2 2.8-.4 2.8-1.6 0-.9-.9-1.5-1.9-1.9.3-.6.5-1.2.5-2 0-2.5-1.7-4.3-2.6-5.8-.8-1.3-.5-2.3-.5-3.6C15.5 3.9 14.2 2 12 2zm-1.5 4.2c.4 0 .7.4.7 1s-.3 1-.7 1-.7-.4-.7-1 .3-1 .7-1zm3 0c.4 0 .7.4.7 1s-.3 1-.7 1-.7-.4-.7-1 .3-1 .7-1zM12 9c.9 0 2 .6 2 1s-1.1 1.2-2 1.2-2-.8-2-1.2.9-1 2-1z" },
  windows: { label: "Windows", short: "Windows", icon: "M3 5.5l7.4-1v7.1H3V5.5zm0 13l7.4 1v-7H3v6zm8.3 1.2L21 21v-8.4h-9.7v7.1zm0-15.4v7.3H21V3l-9.7 1.3z" },
  macos: { label: "macOS", short: "Mac", icon: "M18.7 19.5c-.8 1.2-1.7 2.5-3 2.5-1.4 0-1.8-.8-3.3-.8-1.6 0-2 .8-3.3.8-1.3.1-2.3-1.3-3.1-2.5C4.2 17 2.9 12.5 4.7 9.4c.9-1.5 2.4-2.5 4.1-2.5 1.3 0 2.5.9 3.3.9.8 0 2.2-1.1 3.8-.9.7 0 2.5.3 3.7 2-.1.1-2.2 1.3-2.2 3.8 0 3 2.6 4 2.7 4-.1.1-.4 1.4-1.4 2.8zM13 3.5c.7-.8 1.9-1.5 2.9-1.5.1 1.2-.3 2.3-1 3.2-.7.8-1.8 1.5-2.9 1.4-.2-1.1.4-2.3 1-3.1z" },
  ios: { label: "iPhone e iPad", short: "iPhone", icon: "M16 1H8C6.34 1 5 2.34 5 4v16c0 1.66 1.34 3 3 3h8c1.66 0 3-1.34 3-3V4c0-1.66-1.34-3-3-3zm-2 20h-4v-1h4v1zm3.25-3H6.75V4h10.5v14z" },
  tvos: { label: "Apple TV", short: "Apple TV", icon: "M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z" },
  roku: { label: "Roku", short: "Roku", icon: "M4 6h16v12H4zM2 4v16h20V4H2zm6 4v8h2v-3h1l2 3h2.3l-2.2-3.2C14 12.4 15 11.4 15 10c0-1.7-1.3-2-3-2H8zm2 1.7h2c.6 0 1 .2 1 .6s-.4.7-1 .7h-2V9.7z" },
  webos: { label: "LG (webOS)", short: "LG", icon: "M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z" },
  tizen: { label: "Samsung (Tizen)", short: "Samsung", icon: "M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z" },
  web: { label: "Web", short: "Web", icon: "M12 2a10 10 0 100 20 10 10 0 000-20zm6.93 6h-2.95a15.65 15.65 0 00-1.38-3.56A8.03 8.03 0 0118.93 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.99 7.99 0 015.08 16zm2.95-8H5.08a7.99 7.99 0 014.33-3.56A15.65 15.65 0 008.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 01-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z" },
};

/** Descobre o aparelho de quem abriu a loja (para o "Recomendado para você"). */
export function detectPlatform() {
  const ua = navigator.userAgent || "";
  if (/AFT[A-Z]|Fire TV|Silk.*AFT/i.test(ua)) return "firetv";
  if (/Android/i.test(ua) && /TV|BRAVIA|AndroidTV|GoogleTV|SMART-TV|MiTV|Chromecast/i.test(ua)) return "androidtv";
  if (/Android/i.test(ua)) return "android";
  if (/Web0S|webOS/i.test(ua)) return "webos";
  if (/Tizen/i.test(ua)) return "tizen";
  if (/AppleTV|tvOS/i.test(ua)) return "tvos";
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  if (/Macintosh|Mac OS X/i.test(ua)) return "macos";
  if (/Windows/i.test(ua)) return "windows";
  if (/Linux|X11|CrOS/i.test(ua)) return "linux";
  return "";
}

const fileNameOf = (app, ext) => { try { const n = decodeURIComponent(new URL(app.downloadUrl, location.href).pathname.split("/").pop() || ""); return n.endsWith(`.${ext}`) ? n : `arquivo.${ext}`; } catch { return `arquivo.${ext}`; } };

/** Passo a passo de instalação por sistema (e pelo tipo do arquivo). */
export function installSteps(app) {
  const ext = app.fileExt || "";
  const code = app.downloaderCode;
  switch (app.platform) {
    case "android": return [
      "Toque em Baixar e espere o download terminar.",
      "Abra o arquivo baixado (na notificação ou na pasta Downloads).",
      "Se o Android pedir, permita “Instalar apps desconhecidos” para o seu navegador.",
      "Toque em Instalar e depois em Abrir.",
    ];
    case "androidtv": case "firetv": return [
      `Na loja da sua TV, instale o app gratuito “Downloader” (by AFTVnews).`,
      code ? `Abra o Downloader e digite o código ${code}.` : "Abra o Downloader e digite o endereço de download mostrado nesta página.",
      "Quando o download terminar, toque em Instalar. Se a TV pedir, permita “fontes desconhecidas” para o Downloader.",
      "Abra o Delta TV na lista de apps da TV.",
    ];
    case "linux":
      if (ext === "deb") return ["Baixe o arquivo .deb.", "Dê dois cliques nele para abrir a Central de Programas e clique em Instalar.", "Ou, pelo terminal, na pasta do arquivo: sudo apt install ./" + fileNameOf(app, "deb"), "Abra o Delta TV pelo menu de aplicativos."];
      if (ext === "rpm") return ["Baixe o arquivo .rpm.", "Instale pelo terminal: sudo dnf install ./" + fileNameOf(app, "rpm"), "Abra o Delta TV pelo menu de aplicativos."];
      if (ext === "appimage") return ["Baixe o arquivo .AppImage.", "Clique com o botão direito > Propriedades > Permissões e marque “Permitir executar”.", "Dê dois cliques para abrir."];
      return ["Baixe o arquivo.", "Extraia e siga as instruções do arquivo LEIA-ME."];
    case "windows": return [
      "Baixe e abra o instalador.",
      "Se o Windows mostrar “O Windows protegeu o computador”, clique em Mais informações e depois em Executar assim mesmo.",
      "Siga o instalador e abra o Delta TV pelo menu Iniciar.",
    ];
    case "macos": return [
      ext === "dmg" ? "Baixe e abra o arquivo .dmg." : "Baixe e abra o instalador.",
      "Arraste o Delta TV para a pasta Aplicativos.",
      "Na primeira vez, clique com o botão direito no app e escolha Abrir (o macOS pede só uma vez).",
    ];
    case "ios": case "tvos": return [
      "Baixe o arquivo .ipa.",
      "Instale com uma ferramenta como AltStore ou Sideloadly, no computador.",
      "Em caso de dúvida, fale com o seu revendedor.",
    ];
    case "roku": return ["Baixe o arquivo .zip.", "Ative o modo desenvolvedor da Roku e envie o arquivo pelo navegador, no endereço IP da TV.", "Em caso de dúvida, fale com o seu revendedor."];
    case "webos": case "tizen": return ["Baixe o arquivo.", "Instale pelo modo desenvolvedor da TV.", "Em caso de dúvida, fale com o seu revendedor."];
    case "web": return ["Toque em Abrir.", "Entre com os dados que o seu revendedor passou.", "Dica: adicione à tela inicial para abrir como um app."];
    default: return ["Baixe o arquivo e abra para instalar."];
  }
}
