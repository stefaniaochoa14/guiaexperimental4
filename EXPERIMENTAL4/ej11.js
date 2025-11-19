function buscarPalabra(texto, palabra) {
    let temporal = "";
    let encontrada = false;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        if (c !== " " && c !== "\n") {
            temporal = temporal + c;
        } else {
            if (temporal === palabra) {
                encontrada = true;
            }
            temporal = "";
        }
    }

    if (temporal === palabra) {
        encontrada = true;
    }

    if (encontrada === true) {
        console.log("La palabra", palabra, "SÍ está en el texto.");
    } else {
        console.log("La palabra", palabra, "NO está en el texto.");
    }
}
