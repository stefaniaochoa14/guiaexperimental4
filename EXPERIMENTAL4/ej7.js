function palabrasMinuscula(texto) {
    let cantidad = 0;
    let inicio = true;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        if (c !== " " && c !== "\n") {
            if (inicio === true) {
                if (c >= "a" && c <= "z") {
                    cantidad = cantidad + 1;
                }
            }
            inicio = false;
        } else {
            inicio = true;
        }
    }

    console.log("Palabras con minúscula inicial:", cantidad);
}
