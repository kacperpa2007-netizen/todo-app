const poleZadania = document.getElementById("pole-zadania");
const przyciskDodaj = document.getElementById("przycisk-dodaj");
const listaZadan = document.getElementById("lista-zadan");

// NOWE: Pobieramy nowe elementy z HTML
const komunikatBlad = document.getElementById("komunikat-blad");
const podpowiedz = document.getElementById("podpowiedz");
const pustaLista = document.getElementById("pusta-lista");

const KLUCZ_ZAPISU = "mojeZadaniaTodo";

const zapisaneDane = localStorage.getItem(KLUCZ_ZAPISU);
let zadania = zapisaneDane ? JSON.parse(zapisaneDane) : [];

function zapiszZadania() {
    localStorage.setItem(KLUCZ_ZAPISU, JSON.stringify(zadania));
}

// 2. Funkcja rysująca całą listę HTML od nowa na podstawie tablicy `zadania`
function rysujListe() {
    listaZadan.innerHTML = "";

    // NOWE: Sprawdzamy, czy tablica `zadania` jest pusta
    const czyPusta = zadania.length === 0;
    pustaLista.hidden = !czyPusta; // Pokaż napis "Brak zadań", jeśli tablica jest pusta
    podpowiedz.hidden = czyPusta;  // Pokaż podpowiedź tylko wtedy, gdy jest min. 1 zadanie

    zadania.forEach(function (zadanie, index) {
        const elementListy = document.createElement("li");

        const tekstSpan = document.createElement("span");
        tekstSpan.textContent = zadanie.tekst;

        if (zadanie.zrobione) {
            tekstSpan.classList.add("zrobione");
        }

        tekstSpan.addEventListener("click", function () {
            zadania[index].zrobione = !zadania[index].zrobione;
            zapiszZadania();
            rysujListe();
        });

        const przyciskUsun = document.createElement("button");
        przyciskUsun.textContent = "Usuń";
        przyciskUsun.style.marginLeft = "10px";

        przyciskUsun.addEventListener("click", function () {
            zadania.splice(index, 1);
            zapiszZadania();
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

    // NOWE: Walidacja pustego pola
    if (tekst === "") {
        komunikatBlad.hidden = false;
        poleZadania.classList.add("blad-pola");
        poleZadania.focus();
        return;
    }

    // NOWE: Ukrywamy błąd, gdy udało się dodać poprawne zadanie
    komunikatBlad.hidden = true;
    poleZadania.classList.remove("blad-pola");

    zadania.push({
        tekst: tekst,
        zrobione: false
    });

    zapiszZadania();
    rysujListe();

    poleZadania.value = "";
    poleZadania.focus();
}

// NOWE: Ukryj błąd automatycznie, gdy użytkownik zacznie coś wpisywać
poleZadania.addEventListener("input", function () {
    if (!komunikatBlad.hidden) {
        komunikatBlad.hidden = true;
        poleZadania.classList.remove("blad-pola");
    }
});

przyciskDodaj.addEventListener("click", dodajZadanie);

poleZadania.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        dodajZadanie();
    }
});

rysujListe();
