function contarSignos(texto) {
    let listaSignos = '.,;:!?¿¡"';
    let cantidad = 0;

    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];

        for (let j = 0; j < listaSignos.length; j++) {
            if (caracter === listaSignos[j]) {
                cantidad = cantidad + 1;
            }
        }
    }

    console.log("Signos de puntuación:", cantidad);
}
