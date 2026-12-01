import { auth, db } from './firebase.js';
import { createUserWithEmailAndPassword, updateProfile } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { doc, setDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const form = document.getElementById('registroForm');
const mensaje = document.getElementById('mensaje');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function mostrarMensaje(texto, tipo = 'error') {
  mensaje.textContent = texto;
  mensaje.className = `message ${tipo}`;
}
function validarTexto(valor) { return typeof valor === 'string' && valor.trim().length > 0; }
function fechaValida(valor) {
  if (!valor) return false;
  const fecha = new Date(`${valor}T00:00:00`);
  return !Number.isNaN(fecha.getTime()) && fecha < new Date();
}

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
  const nombre = document.getElementById('nombre').value.trim();
  const apellidos = document.getElementById('apellidos').value.trim();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  const password2 = document.getElementById('password2').value;
  const nacimiento = document.getElementById('nacimiento').value;
  const direccion = document.getElementById('direccion').value.trim();
  const privacidad = document.getElementById('privacidad').checked;

  if (![nombre, apellidos, email, password, password2, nacimiento, direccion].every(validarTexto)) return mostrarMensaje('Completa todos los campos obligatorios.');
  if (!emailRegex.test(email)) return mostrarMensaje('Introduce un correo electrónico válido.');
  if (password.length < 6) return mostrarMensaje('La contraseña debe tener al menos 6 caracteres.');
  if (password !== password2) return mostrarMensaje('Las contraseñas no coinciden.');
  if (!fechaValida(nacimiento)) return mostrarMensaje('Introduce una fecha de nacimiento válida.');
  if (!privacidad) return mostrarMensaje('Debes aceptar la información de privacidad para continuar.');

  const boton = form.querySelector('button[type="submit"]');
  boton.disabled = true; boton.textContent = 'Creando cuenta…';
  try {
    const credencial = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credencial.user, { displayName: `${nombre} ${apellidos}` });
    await setDoc(doc(db, 'usuarios', credencial.user.uid), {
      nombre, apellidos, email, nacimiento, direccion,
      creadoEn: serverTimestamp()
    });
    mostrarMensaje('¡Cuenta creada correctamente! Ya puedes iniciar sesión.', 'success');
    form.reset();
    setTimeout(() => { window.location.href = 'login.html'; }, 1400);
  } catch (error) {
    const errores = {
      'auth/email-already-in-use': 'Este correo ya está registrado.',
      'auth/invalid-email': 'El correo electrónico no es válido.',
      'auth/weak-password': 'La contraseña es demasiado débil.',
      'auth/network-request-failed': 'No se ha podido conectar. Comprueba tu conexión.'
    };
    mostrarMensaje(errores[error.code] || 'No se pudo crear la cuenta. Revisa la configuración de Firebase e inténtalo de nuevo.');
  } finally {
    boton.disabled = false; boton.innerHTML = 'Crear cuenta <span>→</span>';
  }
});
