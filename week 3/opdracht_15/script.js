let aantal = 0;

let tellerElement = document.getElementById("teller");
let waarschuwingElement = document.getElementById("waarschuwing");
let plusKnop = document.getElementById("plusKnop");
let resetKnop = document.getElementById("resetKnop");

plusKnop.addEventListener("click", function() {
    aantal = aantal + 1; 
    tellerElement.textContent = "Aantal: " + aantal;

    if (aantal >= 5) {
        waarschuwingElement.textContent = "Pauze? Water is ook lekker";
    } else if (aantal >= 3) {
        waarschuwingElement.textContent = "Dat zijn er best veel...";
    } else {
        waarschuwingElement.textContent = "";
    }
});

resetKnop.addEventListener("click", function() {
    aantal = 0;
    tellerElement.textContent = "Aantal: " + aantal;
    waarschuwingElement.textContent = "";
});

// AI gebruikt voor hulp, wel zelf geprobeerd.