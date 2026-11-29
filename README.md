```
Kategori: Kryptering och integritet (verktyg)
Tagline: Trackers only see strangers.
Plattform: Raydium LaunchLab
CA: 9S1zCGf8QpUbBN5bi2XtmSenXGsoQtD7QFqP3SsQMjXg   Domän: unlinked.trade (förslag)   X: @UnlinkedTrading
```

# UNLINKED ($UNLINKED)

Trade from a fresh wallet on every buy. One key, made in the browser, finds them all. Wallet trackers, copy-bots and Axiom only see strangers.

Förebild: Azuo (azuo.trade): en ny adress per betalning, nyckeln i webbläsaren. UNLINKED är samma idé för trading.

## Vad som är riktigt / larp

**Riktigt (live, gratis, inga API-nycklar):**
- **Vault:** 12 ord (BIP39) skapas i webbläsaren och sparas bara i webbläsarens localStorage. Wallet #1, #2, #3 … tas fram med Phantoms sökväg `m/44'/501'/n'/0'` (SLIP-0010, ed25519), så samma 12 ord öppnar samma wallets i Phantom. Saldo och "Fresh/Used" läses från publik Solana-RPC. Privata nycklar kan visas och kopieras för import i Axiom. Inget skickas någonstans.
- **Trail check:** klistra in en wallet → läser de 40 senaste och 12 äldsta transaktionerna via publik RPC (`solana-rpc.publicnode.com`, reserv `/api/rpc`) och visar alla wallets den skickat SOL till eller fått SOL från. Terminal-avgifter, Jito-tips och överföringar inne i swappar räknas inte. Kända börser namnges. Linked score 0–100, "first funded by", graf, följ vidare med ett klick, delningskort 1200×630 och `?w=<wallet>`-länk.
- Live-lampan i menyn visar Live när publik Solana-data svarar.

**Larp (märkt "Coming" på sajten):** private top-ups via Helius Privacy Rings / NEAR Intents, auto-sweep efter sälj, one-click fresh buy.

Kryptot (`vendor/ulc.js`) är byggt från @scure/bip39, @noble/hashes, @noble/curves och @scure/base och testat mot ed25519-hd-key + tweetnacl: "abandon … about" ger `HAgk14JpMQLgt6rVgv7cBQFJWFto5Dqxi472uT3DKpqk` på #1, samma som Phantom.

## Fyll i vid launch
Överst i scriptet i `index.html`:
- `CONFIG.ca`: CA:n. Köpknapparna går då till Raydium LaunchLab (eller pump.fun om CA:n slutar på `pump`), Chart till DexScreener.
- `CONFIG.x`, `CONFIG.site`: X-konto och domän (används i delningslänkar och på kortet).
- `CONFIG.fees`: avgiftsfördelningen (just nu 50 % buyback, 30 % bygga vidare, 20 % treasury).
- `og:image`-taggarna i `<head>` och `CONFIG.site` pekar på `https://unlinked-zeta.vercel.app`. Byt till den riktiga domänen när den är kopplad.
- `labels.json`: lägg till kända adresser (börser, avgiftsplånböcker) som trail check ska namnge i stället för att räkna som länk.

## Filer
- `index.html`: hela sajten. `vendor/ulc.js`: kryptot. `fonts/`: egna typsnitt (inga anrop till Google). `api/rpc.js`: läs-proxy för publik Solana-data. `labels.json`: kända adresser.
- `vercel.json`: säkerhetsrubriker (CSP som bara tillåter sajten själv och den publika Solana-noden).
- `grafik/`: pfp, banner, launch-bild, og och X-kit (`x-kit.md`).

## Kolla efter deploy
- Typsnitten laddar (Funnel Display i rubriken).
- og-bilden syns när länken klistras in i X.
- Live-lampan säger Live.
- Skapa en nyckel i vaulten och se att wallet #1–#3 får saldo och "Fresh".
- Kör trail check på en wallet och se att listan, grafen och kortet fungerar.
