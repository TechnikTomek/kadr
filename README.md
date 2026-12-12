# Kadr

Edytor wideo w przeglądarce i na Maca. Działa podobnie do CapCut, ale wygląda technicznie, w stylu narzędzia do schematów.

**[Otwórz stronę](https://techniktomek.github.io/kadr/)** · **[Edytor w przeglądarce](https://techniktomek.github.io/kadr/app/)** · **[Pobierz na Maca](https://github.com/TechnikTomek/kadr/releases/latest)**

![Kadr](assets/screenshot.jpg)

## Co umie

- Oś czasu z siedmioma ścieżkami: tekst, grafika, nakładka, wideo, audio i muzyka. Klipy przesuwasz, przycinasz i dzielisz. Są znaczniki, przyciąganie oraz blokowanie i wyciszanie ścieżek.
- Efekty przeciągasz na klip: przejścia, filtry, ruch kamery, prędkość, winietę, ziarno, VHS, pasy kinowe i usuwanie zielonego tła.
- Animowane napisy, w tym karaoke w stylu TikTok, dekodowanie i glitch. Auto-napisy tworzą się z wklejonego tekstu.
- Intra (Schemat, HUD, Odliczanie, Glitch, Kurtyna, Terminal, Uderzenie) i outro.
- Obraz w obrazie, grafiki i strzałki, histogram, linie pomocnicze i paleta poleceń ⌘K.
- Eksport do MP4 albo WebM w 720p lub 1080p.

Pliki nie opuszczają komputera. Wszystko dzieje się lokalnie.

## Aplikacja na Maca

Pobierz plik `.dmg` z [Releases](https://github.com/TechnikTomek/kadr/releases/latest): `Kadr-arm64.dmg` dla Maców M1 i nowszych albo `Kadr-x64.dmg` dla Maców z procesorem Intel.

Aplikacja nie ma podpisu Apple, więc przy pierwszym uruchomieniu macOS ją zablokuje. Wtedy otwórz **Ustawienia systemowe → Prywatność i ochrona** i kliknij **Otwórz mimo to**. Zamiast tego możesz wpisać w Terminalu:

```bash
xattr -dr com.apple.quarantine /Applications/Kadr.app
```

## Budowanie

Plik `.dmg` buduje się sam w GitHub Actions po każdej zmianie w `app/` lub `desktop/` na gałęzi `main`. Wersję ustawiasz w `desktop/package.json`. Lokalnie, na Macu:

```bash
cd desktop && mkdir -p app && cp ../app/index.html app/ && npm install && npm run dist
```

Asystent AI działa tylko w wersji Kadr otwartej w Claude. W przeglądarce i w aplikacji `.dmg` cała reszta działa normalnie.
