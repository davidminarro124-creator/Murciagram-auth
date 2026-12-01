import { auth, db } from './firebase.js';
import { signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { addDoc, collection, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const form = document.getElementById('loginForm');
const mensaje = document.getElementById('mensaje');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function mostrarMensaje(texto, tipo = 'error') { mensaje.textContent = texto; mensaje.className = `message ${tipo}`; }

document.querySelectorAll('.toggle-password').forEach(boton => {
  boton.addEventListener('click', () => {
    const input = document.getElementById(boton.dataset.target);
    const mostrar = input.type === 'password';
    input.type = mostrar ? 'text' : 'password';
    boton.textContent = mostrar ? 'Ocultar' : 'Mostrar';
    boton.setAttribute('aria-label', mostrar ? 'Ocultar contraseña' : 'Mostrar contraseña');
  });
});

form.addEventListener('submit', async evento => {
  evento.preventDefault();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  if (!email || !password) return mostrarMensaje('Introduce el correo y la contraseña.');
  if (!emailRegex.test(email)) return mostrarMensaje('Introduce un correo electrónico válido.');

  const boton = form.querySelector('button[type="submit"]');
  boton.disabled = true; boton.textContent = 'Entrando…';
  try {
    const credencial = await signInWithEmailAndPassword(auth, email, password);
    await addDoc(collection(db, 'accesos'), { uid: credencial.user.uid, fecha: serverTimestamp() });
    mostrarMensaje('Inicio de sesión correcto.', 'success');
    // La práctica no requiere una página privada; dejamos confirmación visible.
    form.reset();
  } catch (error) {
    const errores = {
      'auth/invalid-credential': 'Correo o contraseña incorrectos.',
      'auth/user-not-found': 'No existe una cuenta con ese correo.',
      'auth/wrong-password': 'La contraseña es incorrecta.',
      'auth/invalid-email': 'El correo electrónico no es válido.',
      'auth/too-many-requests': 'Demasiados intentos. Espera un momento y vuelve a probar.',
      'auth/network-request-failed': 'No se ha podido conectar. Comprueba tu conexión.'
    };
    mostrarMensaje(errores[error.code] || 'No se pudo iniciar sesión. Revisa la configuración de Firebase.');
  } finally {
    boton.disabled = false; boton.innerHTML = 'Iniciar sesión <span>→</span>';
  }
});
