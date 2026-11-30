class Auto {
  constructor(rendszam, tartalyMeret, atlagFogyasztas, megtettKm) {
    this.rendszam = rendszam;
    this.tartalyMeret = tartalyMeret;
    this.atlagFogyasztas = atlagFogyasztas;
    this.megtettKm = megtettKm;
    this.uzemanyag = 0;
    this.szervizOtaKm = megtettKm % 10000;

    this.szerviz();
  }

  tankol(mennyiseg) {
    if (mennyiseg > 0 && this.uzemanyag + mennyiseg <= this.tartalyMeret) {
      this.uzemanyag += mennyiseg;
      return true;
    }
    return false;
  }

  szerviz() {
    this.szervizOtaKm = 0;
  }

  szaguld(tavolsag) {
    if (this.szervizOtaKm >= 10000) {
      return "szerviz";
    }

    const szuksegesUzemanyag = (tavolsag / 100) * this.atlagFogyasztas;
    if (this.uzemanyag < szuksegesUzemanyag) {
      return "tankolj";
    }

    this.uzemanyag -= szuksegesUzemanyag;
    this.megtettKm += tavolsag;
    this.szervizOtaKm += tavolsag;

    return "siker";
  }
}

const kocsi = new Auto("MMM-777", 50, 6.5, 9900);
