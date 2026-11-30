class Kor {
  constructor(sugar, x, y, hatterSzin) {
    this.sugar = sugar;
    this.x = x;
    this.y = y;
    this.hatterSzin = hatterSzin;

    const atmero = this.sugar * 2;

    this.el = document.createElement("div");
    this.el.style.width = `${atmero}px`;
    this.el.style.height = `${atmero}px`;
    this.el.style.borderRadius = "50%";
    this.el.style.backgroundColor = this.hatterSzin;
    this.el.style.position = "absolute";
    this.el.style.left = `${this.x}px`;
    this.el.style.top = `${this.y}px`;
    this.el.style.transition = "left 1s ease, top 1s ease";

    document.body.appendChild(this.el);
  }

  moveToXY(x, y) {
    this.x = x;
    this.y = y;
    this.el.style.left = `${this.x}px`;
    this.el.style.top = `${this.y}px`;
  }
}


const kor1 = new Kor(40, 200, 20, "yellow");
const kor2 = new Kor(70, 400, 170, "green");
const kor3 = new Kor(110, 600, 270, "lightgreen");
const kor4 = new Kor(170, 700, 670, "magenta");

setTimeout(() => {
  kor1.moveToXY(350, 570);
  kor2.moveToXY(20, 700);
  kor3.moveToXY(200, 170);
  kor4.moveToXY(300, 200);
}, 500);