const fs = require("fs");
const csv = require("csv-parser");
const admin = require("firebase-admin");
const crypto = require("crypto");

// 1. Inicializar Firebase Admin con tu llave privada
const serviceAccount = require("./serviceAccountKey.json");
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();
const DOMINIO_WEB = "https://web.app"; // Cambia esto por tu URL real
const resultados = [];

// Función para generar un ID corto difícil de adivinar (ej: perez-a8f2)
function generarIdSeguro(nombre) {
  const prefijo = nombre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Quitar acentos
    .replace(/[^a-z0-9]/g, "") // Quitar espacios y símbolos
    .substring(0, 8);
  const codigoAleatorio = crypto.randomBytes(2).toString("hex"); // 4 caracteres hex
  return `${prefijo}-${codigoAleatorio}`;
}

// 2. Leer el archivo CSV
fs.createReadStream("invitados.csv")
  .pipe(csv())
  .on("data", (fila) => resultados.push(fila))
  .on("end", async () => {
    console.log(`Leyendo ${resultados.length} registros...`);

    // Firestore permite lotes (batches) de hasta 500 operaciones a la vez
    const batch = db.batch();
    let reporteCsv = "Nombre,Pases,Enlace_Personalizado\n";

    resultados.forEach((invitado) => {
      const idUnico = generarIdSeguro(invitado.nombre);
      const docRef = db.collection("invitados").doc(idUnico);

      // Preparar documento para Firestore
      batch.set(docRef, {
        nombre: invitado.nombre.trim(),
        pases: parseInt(invitado.pases, 10) || 1,
        confirmado: false,
        fechaConfirmacion: null,
        mensaje: "",
      });

      // Guardar el link generado para entregárselo a los novios
      const link = `${DOMINIO_WEB}/?id=${idUnico}`;
      reporteCsv += `"${invitado.nombre.trim()}",${invitado.pases},${link}\n`;
    });

    try {
      // 3. Subir todos los invitados en una sola petición
      await batch.commit();
      console.log("✅ ¡Todos los invitados se subieron a Firestore!");

      // 4. Crear archivo con los links listos para compartir
      fs.writeFileSync("enlaces-listos.csv", reporteCsv, "utf8");
      console.log("📄 Archivo 'enlaces-listos.csv' generado con éxito.");
    } catch (error) {
      console.error("❌ Error al subir datos:", error);
    }
  });
const fs = require("fs");
const csv = require("csv-parser");
const admin = require("firebase-admin");
const crypto = require("crypto");

// 1. Inicializar Firebase Admin con tu llave privada
const serviceAccount = require("./serviceAccountKey.json");
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();
const DOMINIO_WEB = "https://web.app"; // Cambia esto por tu URL real
const resultados = [];

// Función para generar un ID corto difícil de adivinar (ej: perez-a8f2)
function generarIdSeguro(nombre) {
  const prefijo = nombre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Quitar acentos
    .replace(/[^a-z0-9]/g, "") // Quitar espacios y símbolos
    .substring(0, 8);
  const codigoAleatorio = crypto.randomBytes(2).toString("hex"); // 4 caracteres hex
  return `${prefijo}-${codigoAleatorio}`;
}

// 2. Leer el archivo CSV
fs.createReadStream("invitados.csv")
  .pipe(csv())
  .on("data", (fila) => resultados.push(fila))
  .on("end", async () => {
    console.log(`Leyendo ${resultados.length} registros...`);

    // Firestore permite lotes (batches) de hasta 500 operaciones a la vez
    const batch = db.batch();
    let reporteCsv = "Nombre,Pases,Enlace_Personalizado\n";

    resultados.forEach((invitado) => {
      const idUnico = generarIdSeguro(invitado.nombre);
      const docRef = db.collection("invitados").doc(idUnico);

      // Preparar documento para Firestore
      batch.set(docRef, {
        nombre: invitado.nombre.trim(),
        pases: parseInt(invitado.pases, 10) || 1,
        confirmado: false,
        fechaConfirmacion: null,
        mensaje: "",
      });

      // Guardar el link generado para entregárselo a los novios
      const link = `${DOMINIO_WEB}/?id=${idUnico}`;
      reporteCsv += `"${invitado.nombre.trim()}",${invitado.pases},${link}\n`;
    });

    try {
      // 3. Subir todos los invitados en una sola petición
      await batch.commit();
      console.log("✅ ¡Todos los invitados se subieron a Firestore!");

      // 4. Crear archivo con los links listos para compartir
      fs.writeFileSync("enlaces-listos.csv", reporteCsv, "utf8");
      console.log("📄 Archivo 'enlaces-listos.csv' generado con éxito.");
    } catch (error) {
      console.error("❌ Error al subir datos:", error);
    }
  });

/*
csv delimitado
nombre,pases
Familia Pérez López,4
Juan Carlos Gómez,2
María Fernanda Ruiz,1
  */

/*Obtener la llave privada y renombrarla 
serviceAccountKey.json */

/*
Instalar dependencias 
npm init -y && npm install firebase-admin csv-parser

*/

/* Finalmente ejecutar el scrit
node subir-invitados.js
*/
