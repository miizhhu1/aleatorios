function generarNumeroAleatorio() {
    let numero = Math.floor(Math.random() * 100) + 1;
    return numero;
}


function generarAleatorios() {
    let aleatorios = [];
    let cpmNumero = recuperarInt("txtAleatorio");
    let numeroGenerado;
    if (cpmNumero >= 5 && cpmNumero <= 20) {
        for (let i = 0; i < cpmNumero; i++) {
            console.log(i);

            numeroGenerado = generarNumeroAleatorio();

            aleatorios.push(numeroGenerado);
        }
        mostrarResultados(aleatorios);
    }
    else {
        alert("La cantidad debe estar entre 5 y 20.");
        return;

    }
}
function mostrarResultados(arregloNumeros) {

    let contenidoTabla="";

    contenidoTabla = "<table border='1'>";

    contenidoTabla = contenidoTabla + "<tr>" + "<th>Indice</th>" + "<th>Numero aleatorio</th>" + "</tr>";
    for (let i = 0; i < arregloNumeros.length; i++) {

        contenidoTabla = contenidoTabla + "<tr>" + "<td>" + i + "</td>" + "<td>" + arregloNumeros[i] + "</td>" + "</tr>";
    }

    contenidoTabla = contenidoTabla + "</table>";

    mostrarTexto("divResultados", "");

    document.getElementById("divResultados").innerHTML = contenidoTabla;

}