# Inbjudan – Viktoria och Pontus

Statisk sida på GitHub Pages: https://oskarscholander.github.io/pvinvite/

- `index.html` – inbjudan (gästlösenord `EugenEugenia`, satt i `PASS`)
- `svar.html` – svarssida för värdarna (admin-lösenordet ligger i Apps Script, inte i repot)
- `google-apps-script.gs` – sparar OSA i ett Google-kalkylark

## Koppla svaren

1. Skapa ett nytt Google-kalkylark, t.ex. "OSA Viktoria och Pontus".
2. Tillägg → Apps Script. Ersätt koden med `google-apps-script.gs`, byt `ADMIN_PASSWORD`, spara.
3. Distribuera → Ny distribution → typ **Webbapp**, Kör som **Jag**, Åtkomst **Alla**. Godkänn behörigheterna.
4. Kopiera URL:en (slutar på `/exec`) och sätt den som `ENDPOINT` i `index.html` och `svar.html`.
