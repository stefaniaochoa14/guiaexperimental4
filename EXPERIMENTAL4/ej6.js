function palabrasMayuscula(texto) {
    let cantidad = 0;
    let inicio = true;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        if (c !== " " && c !== "\n") {
            if (inicio === true) {
                if (c >= "A" && c <= "Z") {
                    cantidad = cantidad + 1;
                }
            }
            inicio = false;
        } else {
            inicio = true;
        }
    }

    console.log("Palabras con mayúscula inicial:", cantidad);
}
