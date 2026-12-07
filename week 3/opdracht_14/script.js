let keuze = prompt("Wat wil je drinken: cola, water of koffie?");
let tekstElement = document.getElementById("boodschap");

if (keuze === "cola") {
    tekstElement.textContent = "Je krijgt een blikje cola.";
} else if (keuze === "water") {
    tekstElement.textContent = "Goed bezig lekker gezond.";
} else if (keuze === "koffie") {
    tekstElement.textContent = "Energie incoming.";
} else {
    tekstElement.textContent = "Dat drankje hebben we helaas niet.";
}