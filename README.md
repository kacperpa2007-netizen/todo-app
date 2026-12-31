# Lista zadań (To-Do App)

Prosta aplikacja webowa do zarządzania listą codziennych zadań, napisana w czystym HTML, CSS oraz JavaScripcie (bez zewnętrznych bibliotek).

## Funkcje
- Dodawanie nowych zadań przyciskiem lub klawiszem **Enter** (z blokadą pustych wpisów).
- Oznaczanie zadań jako ukończone (przekreślenie po kliknięciu).
- Usuwanie pojedynczych zadań z listy.
- Automatyczny zapis stanu listy w `localStorage` przeglądarki.
- Responsywny układ dopasowany do komputerów i telefonów.

## Jak uruchomić
1. Otwórz opublikowaną wersję online przez **GitHub Pages** (link z repozytorium).
2. Lub pobierz repozytorium na dysk i otwórz plik `index.html` bezpośrednio w dowolnej przeglądarce (lub przez wtyczkę Live Server w VS Code).

## Czego się nauczyłem
- Manipulacji drzewem DOM (`createElement`, `appendChild`, `addEventListener`).
- Podejścia opartego na stanie aplikacji — przechowywania zadań w tablicy obiektów i ponownego renderowania widoku przy każdej zmianie.
- Zapisywania i odczytywania danych w `localStorage` z użyciem `JSON.stringify()` oraz `JSON.parse()`.
- Podstaw responsywnego stylowania w CSS (Flexbox, `@media`) oraz pracy z Git/GitHub.
- Local storage to dane które są zapisywane lokalnie w przeglądarce przez co można mieć do nich podgląd w DevTools i najlepiej zapistwać tam zwykłe dane nie wrażliwe bo inni by mogli mieć do nich łatwy dostęp.