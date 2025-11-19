function contarVocales(texto) {
    let vocales = "aeiouAEIOU";
    let cantidad = 0;

    for (let i = 0; i < texto.length; i++) {
        let letra = texto[i];

        for (let j = 0; j < vocales.length; j++) {
            if (letra === vocales[j]) {
                cantidad = cantidad + 1;
            }
        }
    }

    console.log("Cantidad de vocales:", cantidad);
}
