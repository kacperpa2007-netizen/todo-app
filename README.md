# Lista zadań (To-Do App)

Prosta aplikacja listy zadań napisana w czystym HTML, CSS i JavaScripcie — bez frameworków. To mój pierwszy opublikowany projekt w drodze do pracy jako full-stack developer.

**Wersja na żywo:** https://kacperpa2007-netizen.github.io/todo-app/

## Co potrafi

- Dodawanie zadań (puste zadanie jest blokowane)
- Oznaczanie zadania jako zrobione przez kliknięcie w jego treść
- Usuwanie zadań
- Zapisywanie listy w `localStorage`, więc zadania zostają po odświeżeniu strony

## Technologie

- HTML
- CSS
- JavaScript (vanilla)
- `localStorage` + `JSON.stringify` / `JSON.parse`
- GitHub Pages (publikacja)

## Czego się nauczyłem

`localStorage` zapisuje dane lokalnie w przeglądarce, więc można je podejrzeć w DevTools. Dlatego najlepiej trzymać tam zwykłe, niewrażliwe dane — hasła czy tokeny byłyby tam łatwe do podejrzenia. Dane nie znikają po zamknięciu karty i zostają, dopóki ich nie usunę albo użytkownik nie wyczyści danych przeglądarki. Ponieważ `localStorage` trzyma tylko tekst, tablicę zadań zapisuję przez `JSON.stringify`, a wczytuję przez `JSON.parse`.

## Jak uruchomić lokalnie

Otwórz plik `index.html` w przeglądarce. Nie trzeba nic instalować.

## Pomysły na rozwój

- Komunikat przy próbie dodania pustego zadania
- Informacja, gdy lista jest pusta
- Podpowiedź, że kliknięcie w zadanie oznacza je jako zrobione
