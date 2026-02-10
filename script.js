const age = 18;
//Vienpakopė Salyga if
if (age >= 18) {
  console.log(`Gali pirkti alkocholi`);
} else {
  console.log(`Alkacholi pirkti draudziama`);
}
// Daugiapakopių if salygu tikrinimas
let tautybe = "ang";
if (tautybe === "USA") {
  console.log("Sveiki atvyke amerikos pilieti");
} else if (tautybe === "GBA") {
  console.log("Sveiki atvyke Didziosios Britanijos pilieti");
} else if (tautybe === "DE") {
  console.log("Sveiki atvyke Vokietijosjos pilieti");
} else if (tautybe === "SWID") {
  console.log("Sveiki atvyke Svedijos pilieti");
} else if (tautybe === "GRC") {
  console.log("Sveiki atvyke Graikijos pilieti");
} else {
  console.log("Sveiki atvyke nezinomas svetimsali");
}

// Daugiapakopių if salygu tikrinimas
// Iveskite valiuta
let curency = "¥";
switch (curency) {
  case "$":
    console.log("Jusu valiuta amerikos doleriai");
    break;
  case "€":
    console.log("Jusu valiuta britanijos svarai");
    break;
  case "¥":
    console.log("Jusu valiuta kinijos juaniai");
    break;
  case "kr":
    console.log("Jusu valiuta Svedijos kronos");
    break;
  default:
    console.log("Jus nepasirinkote valiutos tipo");
}

// Sąlyginis (trigubas) operatorius
age >= 18
  ? console.log(`Gali pirkti alkocholi`)
  : console.log(`Alkocholi pirkti draudziama`);
//   Salyginiai tikrinimo teiginaiai pavizdziui klubo nario nuolaidai gauti
let isNarys = false;
let isPensininkas = false;
let isStudentas = false;
let isInvalidas = false;
let nuolaida = isNarys
  ? 0.2 + " Nario"
  : isPensininkas
  ? 0.3 + " Pensininko"
  : isStudentas
  ? 0.1 + " Studento"
  : isInvalidas
  ? 0.4 + " Invalido"
  : 0;
console.log(`Jus gaunate: ${nuolaida} nuolaida`);
