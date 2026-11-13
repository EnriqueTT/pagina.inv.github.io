import { initializeApp } from "https://gstatic.com";
import { getFirestore, doc, getDoc, updateDoc } from "https://gstatic.com";

// 1. Tu configuración de Firebase (la obtienes en la consola de Firebase)
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "://firebaseapp.com",
  projectId: "tu-proyecto",
  storageBucket: "://appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef",
};

// Inicializar Firebase y Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 2. Leer el parámetro "id" de la URL
const parametrosUrl = new URLSearchParams(window.location.search);
const invitadoId = parametrosUrl.get("id"); // Ej: "familia-perez"

// 3. Función para cargar los datos del invitado
async function cargarInvitacion() {
  if (!invitadoId) {
    document.getElementById("nombre-invitado").textContent = "¡Estás invitado!";
    return;
  }

  try {
    const docRef = doc(db, "invitados", invitadoId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const datos = docSnap.data();
      // Mostrar datos en el HTML
      document.getElementById("nombre-invitado").textContent =
        `Hola, ${datos.nombre}`;
      document.getElementById("num-pases").textContent = datos.pases;
    } else {
      document.getElementById("nombre-invitado").textContent =
        "Invitación no encontrada";
    }
  } catch (error) {
    console.error("Error al leer Firestore:", error);
  }
}

// 4. Función para guardar la confirmación (RSVP)
document.getElementById("btn-confirmar").addEventListener("click", async () => {
  if (!invitadoId) return;

  try {
    const docRef = doc(db, "invitados", invitadoId);
    await updateDoc(docRef, {
      confirmado: true,
      fechaConfirmacion: new Date(),
    });
    alert("¡Gracias por confirmar tu asistencia!");
  } catch (error) {
    console.error("Error al confirmar:", error);
  }
});

// Ejecutar al abrir la página
cargarInvitacion();

/*<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Nuestra Boda</title>
</head>
<body>
  <h1 id="nombre-invitado">Cargando invitación...</h1>
  <p>Hemos reservado <strong id="num-pases">0</strong> pases para ustedes.</p>
  
  <button id="btn-confirmar">Confirmar Asistencia</button>

  <!-- Importar tu script como módulo -->
  <script type="module" src="app.js"></script>
</body>
</html>*/
