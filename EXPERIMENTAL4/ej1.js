function contarPalabras(texto) {
    let palabras = 0;
    let dentro = false;

    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];

        if (caracter !== " " && caracter !== "\n") {
            if (dentro === false) {
                palabras = palabras + 1;
                dentro = true;
            }
        } else {
            dentro = false;
        }
    }

    console.log("Número de palabras:", palabras);
}