function contarConsonantes(texto) {
    let vocales = "aeiouAEIOU";
    let cantidad = 0;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        let esLetraMinus = (c >= "a" && c <= "z");
        let esLetraMayus = (c >= "A" && c <= "Z");
        let esLetra = esLetraMinus || esLetraMayus;

        let esVocal = false;

        for (let j = 0; j < vocales.length; j++) {
            if (c === vocales[j]) {
                esVocal = true;
            }
        }

        if (esLetra && esVocal === false) {
            cantidad = cantidad + 1;
        }
    }

    console.log("Cantidad de consonantes:", cantidad);
}
