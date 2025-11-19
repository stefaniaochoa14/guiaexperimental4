function contarParrafos(texto) {
    let cantidad = 1;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === "\n") {
            cantidad = cantidad + 1;
        }
    }

    console.log("Número de párrafos:", cantidad);
}
