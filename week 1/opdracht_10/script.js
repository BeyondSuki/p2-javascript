function groet_ochtend() {
    document.body.style.backgroundColor = "lightyellow"
    document.getElementById("h1").style.color = "black"
    document.getElementById("h1").textContent = "Goedemorgen"
}

function groet_middag() {
    document.body.style.backgroundColor = "orange"
    document.getElementById("h1").style.color = "black"
    document.getElementById("h1").textContent = "Goedemiddag"
}

function groet_avond() {
    document.body.style.backgroundColor = "darkblue"
    document.getElementById("h1").style.color = "white"
    document.getElementById("h1").textContent = "goedeavond"
}

groet_ochtend();