const poleZadania = document.getElementById("pole-zadania");
const przyciskDodaj = document.getElementById("przycisk-dodaj");
const listaZadan = document.getElementById("lista-zadan");

function dodajZadanie() {
    // 1. Pobierz tekst i usuń zbędne spacje z początku i końca (.trim())
    const tekst = poleZadania.value.trim();

    // 2. Jeśli pole jest puste, przerwij działanie funkcji
    if (tekst === "") {
        return;
    }

    // 3. Stwórz nowy element listy <li> i wpisz do niego treść zadania
    const nowyElement = document.createElement("li");
    nowyElement.textContent = tekst;

    // 4. Dodaj gotowy <li> do listy <ul> na stronie
    listaZadan.appendChild(nowyElement);

    // 5. Wyczyść pole tekstowe i ustaw w nim z powrotem kursor
    poleZadania.value = "";
    poleZadania.focus();
}

// Reakcja na kliknięcie przycisku „Dodaj”
przyciskDodaj.addEventListener("click", dodajZadanie);

// Reakcja na wciśnięcie klawisza Enter wewnątrz pola tekstowego
poleZadania.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        dodajZadanie();
    }
});
