const poleZadania = document.getElementById("pole-zadania");
const przyciskDodaj = document.getElementById("przycisk-dodaj");
const listaZadan = document.getElementById("lista-zadan");

const komunikatBlad = document.getElementById("komunikat-blad");
const podpowiedz = document.getElementById("podpowiedz");
const pustaLista = document.getElementById("pusta-lista");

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

// Funkcja uruchamiająca tryb edycji dla wybranego zadania
function wlaczEdycje(index, elementListy, etykietaLabel) {
    const aktualnyTekst = zadania[index].tekst;

    const inputEdycji = document.createElement("input");
    inputEdycji.type = "text";
    inputEdycji.className = "pole-edycji";
    inputEdycji.value = aktualnyTekst;

    let zakonczono = false;

    function zapiszZmiane() {
        if (zakonczono) return;
        zakonczono = true;

        const nowyTekst = inputEdycji.value.trim();
        if (nowyTekst !== "") {
            zadania[index].tekst = nowyTekst;
            zapiszZadania();
        }
        rysujListe();
    }

    function anulujZmiane() {
        if (zakonczono) return;
        zakonczono = true;
        rysujListe();
    }

    inputEdycji.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            zapiszZmiane();
        } else if (event.key === "Escape") {
            anulujZmiane();
        }
    });

    inputEdycji.addEventListener("blur", zapiszZmiane);

    elementListy.replaceChild(inputEdycji, etykietaLabel);
    inputEdycji.focus();
    inputEdycji.select();
}

// NOWE: Dodaliśmy opcjonalny parametr `indeksDoFokusu`, żeby przywrócić fokus na checkbox po przerysowaniu
function rysujListe(indeksDoFokusu = null) {
    listaZadan.innerHTML = "";

    const czyPusta = zadania.length === 0;
    pustaLista.hidden = !czyPusta;
    podpowiedz.hidden = czyPusta;
    stopkaZadan.hidden = czyPusta;

    const liczbaZrobionych = zadania.filter(z => z.zrobione).length;
    const liczbaPozostalych = zadania.length - liczbaZrobionych;

    licznikZadan.textContent = "Do zrobienia: " + liczbaPozostalych;
    przyciskWyczyscZrobione.hidden = liczbaZrobionych === 0;

    zadania.forEach(function (zadanie, index) {
        const elementListy = document.createElement("li");
        if (zadanie.zrobione) {
            elementListy.classList.add("ukonczone");
        }

        const checkboxId = "zadanie-checkbox-" + index;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = checkboxId;
        checkbox.className = "zadanie-checkbox";
        checkbox.checked = zadanie.zrobione;

        const etykietaLabel = document.createElement("label");
        etykietaLabel.htmlFor = checkboxId;
        etykietaLabel.className = "zadanie-etykieta";

        const tekstSpan = document.createElement("span");
        tekstSpan.className = "tekst-zadania";
        tekstSpan.textContent = zadanie.tekst;

        etykietaLabel.appendChild(checkbox);
        etykietaLabel.appendChild(tekstSpan);

        let timerZmiany = null;

        checkbox.addEventListener("change", function () {
            clearTimeout(timerZmiany);
            timerZmiany = setTimeout(function () {
                zadania[index].zrobione = checkbox.checked;
                zapiszZadania();
                // NOWE: Przekazujemy obecny `index`, aby po odświeżeniu fokus wrócił na ten sam checkbox
                rysujListe(index);
            }, 220);
        });

        etykietaLabel.addEventListener("dblclick", function (event) {
            event.preventDefault();
            clearTimeout(timerZmiany);
            checkbox.checked = zadania[index].zrobione;
            wlaczEdycje(index, elementListy, etykietaLabel);
        });

        const przyciskUsun = document.createElement("button");
        przyciskUsun.type = "button";
        przyciskUsun.className = "przycisk-usun";
        przyciskUsun.textContent = "Usuń";
        przyciskUsun.setAttribute("aria-label", "Usuń zadanie: " + zadanie.tekst);

        przyciskUsun.addEventListener("click", function () {
            clearTimeout(timerZmiany);
            zadania.splice(index, 1);
            zapiszZadania();
            rysujListe();
        });

        elementListy.appendChild(etykietaLabel);
        elementListy.appendChild(przyciskUsun);
        listaZadan.appendChild(elementListy);

        // NOWE: Jeśli to zadanie było właśnie przełączane, ustawiamy fokus z powrotem na jego checkbox
        if (index === indeksDoFokusu) {
            checkbox.focus();
        }
    });
}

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
