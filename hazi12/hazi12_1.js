class Cica {
  constructor(nev, suly, ehes) {
    this.nev = nev;
    this.suly = suly;
    this.ehes = ehes;
  }

  eszik(mennyiseg) {
    if (this.ehes) {
      this.suly += mennyiseg;
      this.ehes = false;
      return true;
    }
    return false;
  }

  futkos() {
    this.suly -= 0.1;
    if (!this.ehes) {
      this.ehes = true;
    }
  }
}

// Példa használatra:
const cirmi = new Cica("Cirmi", 4.2, true);
console.log(cirmi);
console.log(cirmi.eszik(0.3)); 
console.log(cirmi.eszik(0.2)); 
cirmi.futkos();              
console.log(cirmi);