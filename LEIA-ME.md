# Loja Delta TV — loja.deltatv.com.br

Site público onde o cliente baixa os apps oficiais da Delta TV (Android, Android TV, Fire TV, Linux, Windows, macOS…), **sem login**.
Os apps são cadastrados pelo **Superadmin** no painel admin, em **Aplicativos → Loja Delta TV**.

## Como os dados chegam
- Com `VITE_API_URL` no `.env`: a loja lê `GET <API>/api/v1/store/apps` (só leitura, sem login).
- Sem `.env`: a loja mostra os **dados de exemplo** de `src/mock.js` (bom para ver o visual antes de publicar).

## Publicar na VPS
```bash
cd /var/www && git clone <seu-repo> loja-deltatv   # ou envie esta pasta
cd loja-deltatv
cp .env.example .env            # VITE_API_URL=https://api.deltatv.com.br
npm install
npm run build                   # gera dist/
```
Depois configure o Nginx com o arquivo `nginx-loja.conf` (ele também mostra o ajuste de upload grande na API) e rode `certbot --nginx -d loja.deltatv.com.br`.

Para atualizar a loja: `git pull && npm install && npm run build` (não precisa reiniciar nada).

## Testar no computador
```bash
npm install
npm run dev        # http://localhost:5180
```
