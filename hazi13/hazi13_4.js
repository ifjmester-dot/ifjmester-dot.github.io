class Dobokocka {
      #ertek = null;
      #tartott = false;
      #elem = null;

      constructor({ renderTo = null } = {}) {
        this.#elem = document.createElement("div");
        this.#elem.className = "kocka";

        this.#elem.addEventListener("click", () => {
          if (this.#ertek === null) return;
          this.valtsTartast();
        });

        this.#frissitNezet();

        if (renderTo) {
          this.render(renderTo);
        }
      }

      get ertek() {
        return this.#ertek;
      }

      get tartott() {
        return this.#tartott;
      }

      valtsTartast() {
        this.#tartott = !this.#tartott;
        this.#frissitNezet();
        return this.#tartott;
      }

      alaphelyzet() {
        this.#ertek = null;
        this.#tartott = false;
        this.#frissitNezet();
      }

      dob() {
        if (this.#tartott) {
          return this.#ertek;
        }

        const szam = Math.floor(Math.random() * 6) + 1;
        this.#ertek = szam;
        this.#frissitNezet();
        return szam;
      }

      render(cel) {
        const szulo = typeof cel === "string" ? document.querySelector(cel) : cel;
        if (szulo) {
          szulo.appendChild(this.#elem);
          this.#frissitNezet();
        }
        return this.#elem;
      }

      #frissitNezet() {
        if (!this.#elem) return;

        const kijelzettErtek = this.#ertek ?? "-";
        const felirat = this.#tartott ? "TARVA" : "Újradobható";
        this.#elem.innerHTML = `${kijelzettErtek}<span>${felirat}</span>`;
        this.#elem.classList.toggle("tartott", this.#tartott);
      }
    }

    const MAX_DOBAS = 3;
    let dobasSzam = 0;

    const kockak = Array.from({ length: 5 }, () => new Dobokocka({ renderTo: "#asztal" }));
    const dobasBtn = document.getElementById("dobasBtn");
    const ujKorBtn = document.getElementById("ujKorBtn");
    const allapotEl = document.getElementById("allapot");

    function frissitVezerloket() {
      allapotEl.textContent = `Dobás: ${dobasSzam} / ${MAX_DOBAS}`;
      dobasBtn.disabled = dobasSzam >= MAX_DOBAS;
    }

    function vegrehajtDobast() {
      if (dobasSzam >= MAX_DOBAS) return;

      dobasSzam++;
      const eredmenyek = kockak.map((kocka) => kocka.dob());
      frissitVezerloket();

      console.log(
        `${dobasSzam}. dobás eredménye:`,
        eredmenyek,
        "| Tartott kockák:",
        kockak.map((k) => k.tartott)
      );
    }

    function ujKor() {
      dobasSzam = 0;
      kockak.forEach((kocka) => kocka.alaphelyzet());
      frissitVezerloket();
    }

    dobasBtn.addEventListener("click", vegrehajtDobast);
    ujKorBtn.addEventListener("click", ujKor);

    frissitVezerloket();