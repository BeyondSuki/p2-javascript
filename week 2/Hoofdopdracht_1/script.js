function light_mode() {
    document.body.style.backgroundColor = "white"
    document.getElementById("h1").style.color = "black"
    document.getElementById("h1").textContent = "Goede ochtend"

    document.getElementById("sun").style.display = "block"
    document.getElementById("moon").style.display = "none"
}

function dark_mode() {
    document.body.style.backgroundColor = "black"
    document.getElementById("h1").style.color = "white"
    document.getElementById("h1").textContent = "Goede avond"

    document.getElementById("sun").style.display = "none"
    document.getElementById("moon").style.display = "block"
}

light_mode();
