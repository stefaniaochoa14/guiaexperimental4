function caracteresImpares(texto) {
    let cantidad = 0;

    for (let i = 0; i < texto.length; i++) {
        if (i % 2 !== 0) {
            cantidad = cantidad + 1;
        }
    }

    console.log("Caracteres en posiciones impares:", cantidad);
}
