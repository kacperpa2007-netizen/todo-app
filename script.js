const poleZadania = document.getElementById("pole-zadania");
const przyciskDodaj = document.getElementById("przycisk-dodaj");
const listaZadan = document.getElementById("lista-zadan");

const komunikatBlad = document.getElementById("komunikat-blad");
const podpowiedz = document.getElementById("podpowiedz");
const pustaLista = document.getElementById("pusta-lista");

const KLUCZ_ZAPISU = "mojeZadaniaTodo";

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

    zadania.forEach(function (zadanie, index) {
        const elementListy = document.createElement("li");
        if (zadanie.zrobione) {
            elementListy.classList.add("ukonczone");
        }

        // Kontener na ikonę statusu i tekst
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

        // Kliknięcie całego wiersza oznacza lub odznacza zadanie
        elementListy.addEventListener("click", function () {
            zadania[index].zrobione = !zadania[index].zrobione;
            zapiszZadania();
            rysujListe();
        });

        // Przycisk usuwania
        const przyciskUsun = document.createElement("button");
        przyciskUsun.type = "button";
        przyciskUsun.className = "przycisk-usun";
        przyciskUsun.textContent = "Usuń";
        przyciskUsun.setAttribute("aria-label", "Usuń zadanie: " + zadanie.tekst);

        przyciskUsun.addEventListener("click", function (event) {
            event.stopPropagation(); // Zapobiega kliknięciu wiersza pod przyciskiem
            zadania.splice(index, 1);
            zapiszZadania();
            rysujListe();
        });

        elementListy.appendChild(trescDiv);
        elementListy.appendChild(przyciskUsun);
        listaZadan.appendChild(elementListy);
    });
}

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
