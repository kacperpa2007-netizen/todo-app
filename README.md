# Lista zadań (To-Do App)

Prosta i nowoczesna aplikacja webowa do zarządzania listą codziennych zadań, napisana w czystym HTML, CSS oraz JavaScripcie (bez zewnętrznych bibliotek i frameworków). To mój pierwszy opublikowany projekt w drodze do pracy jako full-stack developer.

🔗 **Wersja na żywo:** [https://kacperpa2007-netizen.github.io/todo-app/](https://github.io)

---

## ✨ Funkcje (Co potrafi aplikacja)
* **Dodawanie zadań:** Przyciskiem „Dodaj” lub klawiszem `Enter` (z blokadą i komunikatem przy próbie dodania pustego pola).
* **Oznaczanie i odznaczanie:** Kliknięcie w dowolne zadanie zmienia jego status na ukończone (przekreślenie i zielona ikona).
* **Edycja treści na żywo:** Podwójne kliknięcie w tekst zadania otwiera pole edycji (zapis klawiszem `Enter` lub kliknięciem poza pole, anulowanie klawiszem `Escape`).
* **Zarządzanie listą:** Usuwanie pojedynczych zadań oraz zbiorczy przycisk **„Wyczyść zrobione”** wraz z licznikiem zadań do wykonania.
* **Tryb ciemny (Dark Mode):** Przełącznik motywu jasnego/ciemnego zapamiętujący wybór użytkownika.
* **Trwały zapis danych:** Automatyczny zapis listy zadań oraz wybranego motywu w `localStorage` przeglądarki (dane nie znikają po odświeżeniu strony).
* **Responsywność (RWD) i dostępność:** Układ dopasowany do komputerów, tabletów oraz telefonów, wzbogacony o podstawy SEO i atrybuty ARIA.

---

## 🛠️ Technologie
* **HTML5** (semantyczna struktura, SEO, atrybuty dostępności ARIA)
* **CSS3** (zmienne CSS `:root`, Flexbox, responsywne `@media` queries, obsługa trybu ciemnego)
* **JavaScript (Vanilla ES6+)** (manipulacja drzewem DOM, obsługa zdarzeń, `localStorage`, `JSON.stringify` / `JSON.parse`)
* **Git & GitHub Pages** (kontrola wersji i hosting statyczny)

---

## 🧠 Czego się nauczyłem podczas tworzenia projektu
* Manipulacji drzewem DOM (`createElement`, `appendChild`, `replaceChild`, `addEventListener`, `stopPropagation`).
* Podejścia opartego na stanie aplikacji – przechowywania zadań w tablicy obiektów i ponownego renderowania widoku przy każdej zmianie.
* Zapisywania i odczytywania danych oraz ustawień użytkownika w `localStorage` (pamiętając, że dane w `localStorage` są łatwe do podejrzenia w DevTools, więc nadają się wyłącznie do niepoufnych informacji).
* Budowania spójnego systemu motywów (jasny/ciemny) za pomocą zmiennych CSS.
* Pracy z systemem kontroli wersji Git (VS Code + terminal) oraz wdrażania aplikacji na GitHub Pages.

---

## 🚀 Jak uruchomić projekt
1. **Online:** Otwórz opublikowaną wersję bezpośrednio w przeglądarce: [https://kacperpa2007-netizen.github.io/todo-app/](https://github.io).
2. **Lokalnie:** Pobierz repozytorium na dysk i otwórz plik `index.html` w dowolnej przeglądarce (lub uruchom przez wtyczkę *Live Server* w VS Code) – projekt nie wymaga instalacji żadnych dodatkowych paczek.
