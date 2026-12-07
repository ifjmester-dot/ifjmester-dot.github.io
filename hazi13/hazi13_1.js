function csomagKiszallitas() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const siker = Math.random() < 0.5;

      if (siker) {
        resolve("A csomag megérkezett!");
      } else {
        reject(new Error("A csomag nem érkezett meg"));
      }
    }, 1000);
  });
}

async function futtatas() {
  try {
    const uzenet = await csomagKiszallitas();
    console.log("Siker:", uzenet);
  } catch (hiba) {
    console.error("Hiba:", hiba.message);
  }
}

futtatas();