function rysujListe() {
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

        // Zmienna do rozróżnienia pojedynczego i podwójnego kliknięcia
        let timerKlikniecia = null;

        elementListy.addEventListener("click", function () {
            if (trescDiv.querySelector(".pole-edycji")) return;

            // Czekamy 220ms, żeby sprawdzić, czy użytkownik nie klika drugi raz
            clearTimeout(timerKlikniecia);
            timerKlikniecia = setTimeout(function () {
                zadania[index].zrobione = !zadania[index].zrobione;
                zapiszZadania();
                rysujListe();
            }, 220);
        });

        elementListy.addEventListener("dblclick", function (event) {
            event.stopPropagation();
            // Anulujemy odhaczanie z pierwszego kliknięcia i otwieramy edycję
            clearTimeout(timerKlikniecia);
            if (!trescDiv.querySelector(".pole-edycji")) {
                wlaczEdycje(index, trescDiv, tekstSpan);
            }
        });

        const przyciskUsun = document.createElement("button");
        przyciskUsun.type = "button";
        przyciskUsun.className = "przycisk-usun";
        przyciskUsun.textContent = "Usuń";
        przyciskUsun.setAttribute("aria-label", "Usuń zadanie: " + zadanie.tekst);

        przyciskUsun.addEventListener("click", function (event) {
            event.stopPropagation();
            clearTimeout(timerKlikniecia);
            zadania.splice(index, 1);
            zapiszZadania();
            rysujListe();
        });

        elementListy.appendChild(trescDiv);
        elementListy.appendChild(przyciskUsun);
        listaZadan.appendChild(elementListy);
    });
}
