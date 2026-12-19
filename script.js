function ampliarImagen(imagen) {
    document.getElementById("visor").style.display = "flex";
    document.getElementById("imagenAmpliada").src = imagen.src;
}

function cerrarImagen() {
    document.getElementById("visor").style.display = "none";
}