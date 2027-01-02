# Lista zadań (To-Do App)

Prosta i nowoczesna aplikacja webowa do zarządzania listą codziennych zadań, napisana w czystym HTML, CSS oraz JavaScripcie (bez zewnętrznych bibliotek i frameworków). To mój pierwszy opublikowany projekt w drodze do pracy jako full-stack developer.

🔗 **Wersja na żywo:** [https://kacperpa2007-netizen.github.io/todo-app/](https://github.io)

---

## ✨ Funkcje (Co potrafi aplikacja)
* **Dodawanie zadań:** Przyciskiem „Dodaj” lub klawiszem `Enter` (z blokadą i komunikatem przy próbie dodania pustego pola).
* **Dostępne checkboxy i obsługa klawiatury:** Każde zadanie posiada semantyczny element `<input type="checkbox">` powiązany z `<label>`, dzięki czemu aplikację można w pełni obsługiwać bez myszy (`Tab` do nawigacji, `Spacja` do oznaczania i odznaczania zadań, wyraźny fokus `:focus-visible`).
* **Edycja treści na żywo:** Podwójne kliknięcie w tekst zadania otwiera pole edycji (zapis klawiszem `Enter` lub kliknięciem poza pole, anulowanie klawiszem `Escape`).
* **Zarządzanie listą:** Usuwanie pojedynczych zadań oraz zbiorczy przycisk **„Wyczyść zrobione”** wraz z licznikiem zadań do wykonania.
* **Tryb ciemny (Dark Mode):** Przełącznik motywu jasnego/ciemnego zapamiętujący wybór użytkownika.
* **Trwały zapis danych:** Automatyczny zapis listy zadań oraz wybranego motywu w `localStorage` przeglądarki (dane nie znikają po odświeżeniu strony).
* **Responsywność (RWD) i SEO:** Układ dopasowany do komputerów, tabletów oraz telefonów, wzbogacony o semantyczne tagi HTML5 oraz atrybuty dostępności ARIA.

---

## 🛠️ Technologie
* **HTML5** (semantyczna struktura, SEO, atrybuty dostępności ARIA, powiązane elementy `<label>` i `<input type="checkbox">`)
* **CSS3** (zmienne CSS `:root`, Flexbox, stylowanie `appearance: none` dla checkboxów, stany `:focus-visible`, responsywne `@media` queries, obsługa trybu ciemnego)
* **JavaScript (Vanilla ES6+)** (manipulacja drzewem DOM, obsługa zdarzeń klawiatury i myszy, `localStorage`, `JSON.stringify` / `JSON.parse`)
* **Git & GitHub Pages** (praca na gałęziach, Pull Requesty, hosting statyczny)

---

## 🧠 Czego się nauczyłem podczas tworzenia projektu
* Budowania dostępnych interfejsów (Accessibility) – zastąpienia zwykłych elementów `<span>` prawdziwymi kontrolkami formularzy (`<input type="checkbox">`), co wspiera nawigację klawiaturą oraz czytniki ekranu.
* Manipulacji drzewem DOM (`createElement`, `appendChild`, `replaceChild`, `addEventListener`, `setTimeout` / `clearTimeout`).
* Podejścia opartego na stanie aplikacji – przechowywania zadań w tablicy obiektów i ponownego renderowania widoku przy każdej zmianie.
* Zapisywania i odczytywania danych oraz ustawień użytkownika w `localStorage` (pamiętając, że dane w `localStorage` są łatwe do podejrzenia w DevTools, więc nadają się wyłącznie do niepoufnych informacji).
* Pracy z gałęziami w Git (`feature/task-checkbox`) oraz łączenia zmian przez Pull Requesty na GitHubie.

---

## 🚀 Jak uruchomić projekt
1. **Online:** Otwórz opublikowaną wersję bezpośrednio w przeglądarce: [https://kacperpa2007-netizen.github.io/todo-app/](https://github.io).
2. **Lokalnie:** Pobierz repozytorium na dysk i otwórz plik `index.html` w dowolnej przeglądarce (lub uruchom przez wtyczkę *Live Server* w VS Code) – projekt nie wymaga instalacji żadnych dodatkowych paczek.
