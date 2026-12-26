# ZLEANUJTO – zleanujto.cz

Statický web (jeden soubor `index.html`, bez build kroku).

## Struktura
- `index.html` – celá stránka (HTML + CSS + JS)
- `images/vaclav-holy.jpg` – portrét (nutno vložit, viz níže)
- `CNAME` – vlastní doména pro GitHub Pages
- `robots.txt`, `sitemap.xml` – SEO
- `.nojekyll` – GitHub Pages nebude zpracovávat Jekyll

## Nasazení přes GitHub Pages
1. Nahrajte obsah složky do repozitáře (větev `main`).
2. Settings → Pages → Source: *Deploy from a branch*, `main` / `/ (root)`.
3. Doména: v Settings → Pages vyplňte `zleanujto.cz` a u registrátora nastavte DNS na GitHub Pages.

## Před spuštěním
- Vložte fotku do `images/vaclav-holy.jpg` (stejný název a cesta, na kterou odkazuje stránka a `og:image`).
- V `index.html` je zakomentovaná sekce **Reference** – odkomentujte po schválení citací klientů.
- Odkaz `og:image` ukazuje na `https://zleanujto.cz/images/vaclav-holy.jpg`; pro sdílení na sítích je ideální samostatný obrázek 1200×630.
