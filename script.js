const poleZadania = document.getElementById("pole-zadania");
const przyciskDodaj = document.getElementById("przycisk-dodaj");
const listaZadan = document.getElementById("lista-zadan");

const komunikatBlad = document.getElementById("komunikat-blad");
const podpowiedz = document.getElementById("podpowiedz");
const pustaLista = document.getElementById("pusta-lista");

// NOWE: Elementy trybu ciemnego i stopki
const przyciskMotyw = document.getElementById("przycisk-motyw");
const stopkaZadan = document.getElementById("stopka-zadan");
const licznikZadan = document.getElementById("licznik-zadan");
const przyciskWyczyscZrobione = document.getElementById("wyczysc-zrobione");

const KLUCZ_ZAPISU = "mojeZadaniaTodo";
const KLUCZ_MOTYWU = "mojeTodoMotyw";

// --- OBSŁUGA TRYBU CIEMNEGO ---
function ustawMotyw(czyCiemny) {
    document.body.classList.toggle("ciemny-motyw", czyCiemny);
    przyciskMotyw.textContent = czyCiemny ? "☀️" : "🌙";
    przyciskMotyw.setAttribute("aria-label", czyCiemny ? "Włącz tryb jasny" : "Włącz tryb ciemny");
    przyciskMotyw.setAttribute("title", czyCiemny ? "Włącz tryb jasny" : "Włącz tryb ciemny");
    localStorage.setItem(KLUCZ_MOTYWU, czyCiemny ? "ciemny" : "jasny");
}

// Wczytaj zapisany motyw na starcie strony
const zapisanyMotyw = localStorage.getItem(KLUCZ_MOTYWU);
ustawMotyw(zapisanyMotyw === "ciemny");

przyciskMotyw.addEventListener("click", function () {
    const czyTerazCiemny = document.body.classList.contains("ciemny-motyw");
    ustawMotyw(!czyTerazCiemny);
});

// --- OBSŁUGA ZADAŃ ---
const zapisaneDane = localStorage.getItem(KLUCZ_ZAPISU);
let zadania = zapisaneDane ? JSON.parse(zapisaneDane) : [];

function zapiszZadania() {
    localStorage.setItem(KLUCZ_ZAPISU, JSON.stringify(zadania));
}

function rysujListe() {
    listaZadan.innerHTML = "";

    const czyPusta = zadania.length === 0;
    pustaLista.hidden = !czyPusta;
    podpowiedz.hidden = czyPusta;
    stopkaZadan.hidden = czyPusta;

    // Obliczamy ile zadań zostało oraz ile jest zrobionych
    const liczbaZrobionych = zadania.filter(z => z.zrobione).length;
    const liczbaPozostalych = zadania.length - liczbaZrobionych;

    licznikZadan.textContent = "Do zrobienia: " + liczbaPozostalych;
    // Przycisk "Wyczyść zrobione" pokazuje się tylko, gdy choć 1 zadanie jest ukończone
    przyciskWyczyscZrobione.hidden = liczbaZrobionych === 0;

    zadania.forEach(function (zadanie, index) {
        const elementListy = document.createElement("li");
        if (zadanie.zrobione) {
            elementListy.classList.add("ukonczone");
        }

        const trescDiv = document.createElement("div");
        trescDiv.className = "zadanie-tresc";

        const ikona = document.createElement("span");
        ikona.className = "status-ikona";
        ikona.textContent = "✓";
        ikona.setAttribute("aria-hidden", "true");

        const tekstSpan = document.createElement("span");
        tekstSpan.className = "tekst-zadania";
        tekstSpan.textContent = zadanie.tekst;

        trescDiv.appendChild(ikona);
        trescDiv.appendChild(tekstSpan);

        elementListy.addEventListener("click", function () {
            zadania[index].zrobione = !zadania[index].zrobione;
            zapiszZadania();
            rysujListe();
        });

        const przyciskUsun = document.createElement("button");
        przyciskUsun.type = "button";
        przyciskUsun.className = "przycisk-usun";
        przyciskUsun.textContent = "Usuń";
        przyciskUsun.setAttribute("aria-label", "Usuń zadanie: " + zadanie.tekst);

        przyciskUsun.addEventListener("click", function (event) {
            event.stopPropagation();
            zadania.splice(index, 1);
            zapiszZadania();
            rysujListe();
        });

        elementListy.appendChild(trescDiv);
        elementListy.appendChild(przyciskUsun);
        listaZadan.appendChild(elementListy);
    });
}

// NOWE: Usuwanie wszystkich ukończonych zadań naraz
przyciskWyczyscZrobione.addEventListener("click", function () {
    zadania = zadania.filter(function (zadanie) {
        return !zadanie.zrobione;
    });
    zapiszZadania();
    rysujListe();
});

function dodajZadanie() {
    const tekst = poleZadania.value.trim();

    if (tekst === "") {
        komunikatBlad.hidden = false;
        poleZadania.classList.add("blad-pola");
        poleZadania.focus();
        return;
    }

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
