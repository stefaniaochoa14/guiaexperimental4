function agregarInicio(texto, fragmento) {
    let nuevo = "";

    // copiar fragmento
    let i = 0;
    while (i < fragmento.length) {
        nuevo = nuevo + fragmento[i];
        i = i + 1;
    }

    // espacio
    nuevo = nuevo + " ";

    // copiar texto
    let j = 0;
    while (j < texto.length) {
        nuevo = nuevo + texto[j];
        j = j + 1;
    }

    console.log("Texto agregado al inicio:", nuevo);
}


function agregarFinal(texto, fragmento) {
    let nuevo = "";

    let i = 0;
    while (i < texto.length) {
        nuevo = nuevo + texto[i];
        i = i + 1;
    }

    nuevo = nuevo + " ";

    let j = 0;
    while (j < fragmento.length) {
        nuevo = nuevo + fragmento[j];
        j = j + 1;
    }

    console.log("Texto agregado al final:", nuevo);
}
