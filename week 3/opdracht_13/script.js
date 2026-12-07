let leeftijd = Number(prompt("Wat is je leeftijd?"));
let tekstElement = document.getElementById("resultaat");

if (leeftijd < "18") {
    tekstElement.textContent = "Je mag hier nog niet naar binnen.";
} else {
    tekstElement.textContent = "Welkom!";
}
