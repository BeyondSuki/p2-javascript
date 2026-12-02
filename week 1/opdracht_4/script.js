const p = prompt("in welk jaar bent u geboren?");
const jaartal = 2026

let geboren = "Je bent ongeveer " + (jaartal - p) + " jaar oud.";


document.getElementById("p").textContent = geboren;