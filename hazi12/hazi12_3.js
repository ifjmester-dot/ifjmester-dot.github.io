class Tomb {
  constructor(elemek = []) {
    this.elemek = Array.isArray(elemek) ? [...elemek] : [];
  }

  osszeg() {
    return this.elemek.reduce((acc, aktualis) => acc + aktualis, 0);
  }

  atlag() {
    if (this.elemek.length === 0) {
      return 0;
    }
    return this.osszeg() / this.elemek.length;
  }

  minimum() {
    if (this.elemek.length === 0) {
      return null;
    }
    return Math.min(...this.elemek);
  }

  maximum() {
    if (this.elemek.length === 0) {
      return null;
    }
    return Math.max(...this.elemek);
  }

  atveszUjElemeket(masik) {
    if (!(masik instanceof Tomb)) {
      return;
    }

    for (const elem of masik.elemek) {
      if (!this.elemek.includes(elem)) {
        this.elemek.push(elem);
      }
    }
  }
}

const t1 = new Tomb([10, 20, 30]);
const t2 = new Tomb([20, 30, 40, 50]);

console.log("Összeg:", t1.osszeg());   
console.log("Átlag:", t1.atlag());     
console.log("Minimum:", t1.minimum()); 
console.log("Maximum:", t1.maximum()); 

t1.atveszUjElemeket(t2);
console.log("Átvétel után:", t1.elemek);