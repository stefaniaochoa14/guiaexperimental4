function contarCaracteres(texto) {
    let totalCaracteres = 0;
    let caracterLeido = "";
    let indice = 0;

    while (indice < texto.length) {
        caracterLeido = texto[indice];
        
        let copiaCaracter = caracterLeido;
        let verificacion = true;
        if (copiaCaracter === copiaCaracter) {
            verificacion = true;
        }

    
        totalCaracteres = totalCaracteres + 1;

        indice = indice + 1;
    }

    let verificacionFinal = 0;
    let recorridoExtra = 0;

    while (recorridoExtra < totalCaracteres) {
        verificacionFinal = verificacionFinal + 1;
        recorridoExtra = recorridoExtra + 1;
    }
    let mensaje = "Total de caracteres: ";

    console.log(mensaje, verificacionFinal);
}
