// ===== Pakkausvinkit: lisää omia listaan! =====
const vinkit = [
  "Pakkaa painavimmat tavarat lähelle selkää.",
  "Laita vaihtosukat omaan pussiinsa.",
  "Ota mukaan myös otsalamppu.",
  "Pakkaa eväät helposti saataville.",
  "Muovipussit ovat hyviä märille vaatteille.",
  "Pakkaa mukaan akkupankki puhelimen lataamista varten.",
  "Ota mukaan monikäyttöinen retkiveitsi."
];

const nappi = document.getElementById("vinkkinappi");
const vinkkiRuutu = document.getElementById("vinkki");

nappi.addEventListener("click", function () {
  const arvottu = Math.floor(Math.random() * vinkit.length);
  vinkkiRuutu.textContent = vinkit[arvottu];
});

// ===== Lomake: ei lähetä mitään palvelimelle =====
const lomake = document.getElementById("lomake");
const kiitos = document.getElementById("kiitos");

lomake.addEventListener("submit", function (tapahtuma) {
  tapahtuma.preventDefault(); // estää sivun latautumisen uudelleen

  const nimi = document.getElementById("nimi").value;
  const kohde = document.getElementById("kohde").value;

  kiitos.textContent = "Kiitos, " + nimi + "! Ehdotuksesi (" + kohde + ") on vastaanotettu.";
  kiitos.hidden = false;
  lomake.reset();
});
