function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function teszt() {
  console.log("Várakozás 3,5 másodpercig...");
  await delay(3500);
  alert("Hello");
}

teszt();