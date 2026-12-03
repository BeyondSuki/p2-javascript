function kleur_aanpassen() {
    document.getElementById("h1").textContent = "textVerandert"
    document.getElementById("h1").style.color = "red";
    console.log("pas kleur aan.");
}

kleur_aanpassen();