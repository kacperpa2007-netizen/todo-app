const poleZadania = document.getElementById("pole-zadania");
const przyciskDodaj = document.getElementById("przycisk-dodaj");
const listaZadan = document.getElementById("lista-zadan");

// 1. Tablica przechowująca wszystkie zadania jako obiekty { tekst, zrobione }
let zadania = [];

// 2. Funkcja rysująca całą listę HTML od nowa na podstawie tablicy `zadania`
function rysujListe() {
    // Wyczyść poprzednią zawartość listy na stronie
    listaZadan.innerHTML = "";

    // Przejdź przez każde zadanie w tablicy (index to jego pozycja: 0, 1, 2...)
    zadania.forEach(function (zadanie, index) {
        const elementListy = document.createElement("li");

        // Osobny element <span> na sam tekst zadania (żeby kliknięcie „Usuń” nie przekreślało)
        const tekstSpan = document.createElement("span");
        tekstSpan.textContent = zadanie.tekst;

        if (zadanie.zrobione) {
            tekstSpan.classList.add("zrobione");
        }

        // Kliknięcie w tekst zmienia status zrobione (true <-> false) i odświeża widok
        tekstSpan.addEventListener("click", function () {
            zadania[index].zrobione = !zadania[index].zrobione;
            rysujListe();
        });

        // Przycisk usuwania danego zadania
        const przyciskUsun = document.createElement("button");
        przyciskUsun.textContent = "Usuń";
        przyciskUsun.style.marginLeft = "10px";

        przyciskUsun.addEventListener("click", function () {
            // Usuń 1 element na pozycji `index` z tablicy i odśwież widok
            zadania.splice(index, 1);
            rysujListe();
        });

        elementListy.appendChild(tekstSpan);
        elementListy.appendChild(przyciskUsun);
        listaZadan.appendChild(elementListy);
    });
}

// 3. Dodawanie nowego obiektu do tablicy
function dodajZadanie() {
    const tekst = poleZadania.value.trim();

    if (tekst === "") {
        return;
    }

    // Dodaj obiekt do tablicy zamiast bezpośrednio do HTML
    zadania.push({
        tekst: tekst,
        zrobione: false
    });

    rysujListe();

    poleZadania.value = "";
    poleZadania.focus();
}

przyciskDodaj.addEventListener("click", dodajZadanie);

poleZadania.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        dodajZadanie();
    }
});
