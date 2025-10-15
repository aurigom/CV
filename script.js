// Seleccionamos el formulario por su ID (loginForm) y le añadimos un evento que se dispara cuando se envía (submit)
document.getElementById('loginForm').addEventListener('submit', function (e) {
   // Prevenimos el comportamiento por defecto del formulario (que se enviaría y recargaría la página)
  e.preventDefault();

  // Obtenemos las referencias a los campos de entrada del formulario (email y password)
  const email = document.getElementById('email');
  const password = document.getElementById('password');

  // Inicializamos una variable de tipo boolean que nos dirá si el formulario es válido o no
  let valid = true;


  // Verificamos si el campo email está vacío o no cumple con la expresión regular de un correo válido
  // La expresión regular /^\S+@\S+\.\S+$/ comprueba que el correo tenga formato tipo: texto@texto.texto
  if (!email.value.trim() || !/^\S+@\S+\.\S+$/.test(email.value)) {
     // Si el correo es inválido, añadimos la clase 'is-invalid' para mostrar el mensaje de error en Bootstrap
    email.classList.add('is-invalid');
      // Marcamos el formulario como inválido
    valid = false;
  } else {
     // Si el correo es válido, eliminamos la clase 'is-invalid' en caso de que ya estuviera presente
    email.classList.remove('is-invalid');
  }

// Verificamos si la contraseña está vacía o si tiene menos de 6 caracteres
  if (!password.value.trim() || password.value.length < 6) {
     // Si es inválida, mostramos mensaje de error visual agregando la clase 'is-invalid'
    password.classList.add('is-invalid');
    valid = false;
  } else {
     // Si es válida, quitamos la clase 'is-invalid' en caso de que ya estuviera presente
    password.classList.remove('is-invalid');
  }


  if (valid && password.value == "anauribe123") {
     // Si ambas validaciones pasaron, mostramos una alerta al usuario indicando que ha iniciado sesión correctamente
    alert('Inicio de sesión exitoso');
    // Aquí puedes enviar datos al servidor con fetch/AJAX
  }
});
