# MurciaGram — Registro y autenticación

Proyecto de práctica DAW: formularios de registro e inicio de sesión con HTML, CSS, JavaScript, Firebase Authentication y Cloud Firestore.

## Archivos
- `registro.html`: formulario de alta.
- `login.html`: formulario de autenticación.
- `css/styles.css`: estilos y adaptación responsive.
- `js/firebase.js`: configuración del proyecto Firebase.
- `js/registro.js`: validación y creación de perfil.
- `js/login.js`: autenticación y registro de accesos.
- `design.md`: sistema de diseño.
- `firestore.rules`: reglas iniciales de seguridad.
- `MEMORIA.md`: memoria de entrega para completar.

## Configuración Firebase

El proyecto está conectado a Firebase Authentication y Cloud Firestore.

- Authentication: inicio de sesión mediante correo electrónico y contraseña.
- Firestore: almacenamiento de perfiles de usuario y registro de accesos.
- Las reglas de seguridad están configuradas en `firestore.rules`.
- La configuración de Firebase se encuentra en `js/firebase.js`.

## Colecciones
- `usuarios`: documento cuyo ID es el UID de Firebase Authentication. Guarda los datos de perfil, nunca la contraseña.
- `accesos`: cada documento registra el UID y la fecha/hora del inicio de sesión.

## Comprobaciones recomendadas
- Registro con campos vacíos.
- Correo con formato incorrecto.
- Contraseñas distintas.
- Contraseña con menos de 6 caracteres.
- Registro de correo ya utilizado.
- Inicio de sesión correcto e incorrecto.
- Mostrar/ocultar contraseña.
- Comprobar que el perfil aparece en Firestore y que se crea un registro de acceso.

## IA utilizada
Completa en la memoria la herramienta y el modelo realmente utilizados. No afirmes que has utilizado Cline, Continue u otro agente si no lo has hecho.
