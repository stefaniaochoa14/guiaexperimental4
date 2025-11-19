function contarCaracter(texto, caracter) {
    let cantidad = 0;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === caracter) {
            cantidad = cantidad + 1;
        }
    }

    console.log("El carácter", caracter, "aparece", cantidad, "veces.");
}
