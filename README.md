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

## Interfejs w stylu CapCut (2.4)

- Pionowy pasek kategorii po lewej: Media, Audio, Tekst, Naklejki, Intro, Efekty, Pro, AI.
- Biblioteka efektów dźwiękowych generowanych w przeglądarce (whoosh, beep, uderzenie, riser, klik, glitch, dzwonek, pisanie na klawiaturze).
- Naklejki: emoji i etykiety NEW, LIVE, REC, BETA, SALE.
- Efekty jako kafelki z ikonami, filtry z podglądem koloru.
- Pasek narzędzi z ikonami, odbicie lustrzane, obrót o 90°, przyciski zoomu i pełny ekran podglądu (F).
- Panel właściwości podzielony na zakładki: Podstawowe, Audio, Kolor, Efekty, Animacja.

Ikony: [icons8.com](https://icons8.com) (pakiet iOS Outlined), osadzone w pliku, więc edytor działa offline.

## Kadr Pro i Windows (2.3)

- **Kadr Pro**: płatne rozszerzenie odblokowywane kodem licencji w zakładce Pro. Dodaje klatkami kluczowymi, gradacją kolorów, warstwami korekcyjnymi, maskami, trybami mieszania, EQ, limiterem, wyciszaniem muzyki pod głosem i eksportem do 4K / 60 kl./s.
- **Windows**: instalator `Kadr-Setup-x64.exe` w zakładce Releases.
- Link do płatności ustawiasz w stałej `BUY_URL` w `app/index.html`. Kod jest sprawdzany w przeglądarce (skrót SHA-256), bez serwera licencji.
- **macOS**: aplikacje są podpisane ad hoc. Jeśli system pisze, że Kadr jest „uszkodzony”, uruchom `xattr -cr /Applications/Kadr.app`.

Buildy robi `.github/workflows/build.yml` (macOS i Windows).
