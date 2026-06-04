#!/usr/bin/env node

import { parseArgs, styleText } from "node:util";
import { readFile, writeFile } from "node:fs/promises";
import { argv } from "node:process";

// Obtener argumentos
const args = argv.slice(2);

const options = {
    file: {
        type: "string",
        short: "f"
    },
    output: {
        type: "string",
        short: "o"
    },
    help: {
        type: "boolean",
        short: "h"
    }
};

const { values } = parseArgs({
    args,
    options,
    strict: false
});

// Función para mostrar ayuda
const mostrarAyuda = () => {
    console.log(`
Uso:
  node analizar.js --file archivo.txt
  node analizar.js --file archivo.txt --output resumen.txt

Opciones:
  -f, --file     Archivo de texto a analizar (obligatorio)
  -o, --output   Archivo donde guardar el resumen (opcional)
  -h, --help     Mostrar esta ayuda
`);
};

// Si pide ayuda o falta file
if (values.help || !values.file) {
    mostrarAyuda();
    process.exit(0);
}

try {
    // Leer archivo
    const contenido = await readFile(values.file, {
        encoding: "utf-8"
    });

    // Cálculos
    const lineas = contenido.split("\n").length;
    const palabras = contenido.trim().split(/\s+/).filter(Boolean).length;
    const caracteres = contenido.length;

    // Mostrar resultados coloreados
    console.log(styleText("blue", "=== ANÁLISIS DEL ARCHIVO ==="));
    console.log(
        styleText("green", "Archivo: ") + values.file
    );
    console.log(
        styleText("yellow", "Líneas: ") + lineas
    );
    console.log(
        styleText("yellow", "Palabras: ") + palabras
    );
    console.log(
        styleText("yellow", "Caracteres: ") + caracteres
    );

    // Crear resumen
    const resumen = `
Resumen del análisis

Archivo: ${values.file}
Líneas: ${lineas}
Palabras: ${palabras}
Caracteres: ${caracteres}
`;

    // Guardar archivo si se especifica output
    if (values.output) {
        await writeFile(values.output, resumen, {
            encoding: "utf-8"
        });

        console.log(
            styleText(
                "green",
                `Resumen guardado en: ${values.output}`
            )
        );
    }

} catch (error) {
    console.error(
        styleText(
            "red",
            `Error: ${error.message}`
        )
    );
}