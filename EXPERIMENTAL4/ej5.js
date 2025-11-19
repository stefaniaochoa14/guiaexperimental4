function contarDigitos(texto) {
    let cantidad = 0;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        if (c >= "0" && c <= "9") {
            cantidad = cantidad + 1;
        }
    }

    console.log("Cantidad de dígitos:", cantidad);
}
