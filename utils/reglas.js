rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Reglas para la colección de invitados
    match /invitados/{invitadoId} {
      
      // 1. Permite leer UN documento si conocen el ID exacto en la URL
      allow get: if true;
      
      // 2. Bloquea listar toda la colección (nadie puede descargar la lista completa)
      allow list: if false;
      
      // 3. Bloquea crear o borrar invitados desde la web pública
      allow create, delete: if false;
      
      // 4. Permite actualizar SOLO los campos de confirmación y con datos válidos
      allow update: if request.resource.data.diff(resource.data).affectedKeys()
                       .hasOnly(['confirmado', 'fechaConfirmacion', 'mensaje'])
                    && request.resource.data.confirmado is bool;
    }
  }
}
 /*
 
Cómo te protege cada regla

• Separación de lectura (get vs list): En Firestore, read se divide en get (leer un solo documento por su ID) y list (consultar toda la colección). Al permitir get y bloquear list, un invitado puede ver su propia tarjeta, pero un curioso no puede hacer una consulta para robar los nombres de los demás invitados.
• Bloqueo de escritura (create, delete: if false): Nadie puede agregar invitados extra ni eliminar familias desde el navegador; los invitados solo se cargan desde tu consola de Firebase (o mediante un panel de administrador autenticado).
• Validación de campos (affectedKeys): Evita que alguien manipule el código en su navegador para aumentarse los pases asignados (por ejemplo, cambiar de 2 a 10 pases). La regla verifica que únicamente se modifiquen los campos confirmado, fechaConfirmacion y, opcionalmente, mensaje.

Consejo extra para los enlaces (IDs)

• Usa códigos difíciles de adivinar: En lugar de usar IDs predecibles como familia-perez o invitado-1, genera combinaciones cortas aleatorias como perez-8492 o k9m2x. Así evitas que alguien pruebe apellidos al azar en la URL para ver invitaciones ajenas.

 */