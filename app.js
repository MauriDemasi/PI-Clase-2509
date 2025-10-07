import Usuario2 from "./classes/Usuario2.js";

const form = document.getElementById("form");
const nombreInput = document.getElementById("nombre");
const emailInput = document.getElementById("email");
const edadInput = document.getElementById("edad");
const output = document.getElementById("output");

// 🔹 Referencia global al modal (ya está en el HTML abajo)
const modal = document.getElementById("cambiarPinModal");
const confirmarCambioPin = document.getElementById("confirmarCambioPin");
const cerrarModal = document.getElementById("cerrarModal");

let nuevoUsuario = null; // guardamos referencia al usuario actual

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = nombreInput.value.toString();
  const email = emailInput.value.toString();
  const edad = parseInt(edadInput.value);

  nuevoUsuario = Usuario2.crear(nombre, email, edad);

  output.classList.remove("hidden");
  output.innerHTML = `
    <div class="max-w-sm mx-auto shadow-lg rounded-lg overflow-hidden" id="userCard">
      <div class="px-2 py-2">
        <h2 class="text-xl font-bold mb-2 text-black">Información del Usuario</h2>
        ${nuevoUsuario.mostrarInfo()}
        <button id="btnCambiarPin"
          class="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Cambiar PIN
        </button>
      </div>
    </div>
  `;

  const btnCambiarPin = document.getElementById("btnCambiarPin");

  // 🔹 Mostrar el modal al hacer clic en “Cambiar PIN”
  btnCambiarPin.addEventListener("click", () => {
    modal.classList.remove("hidden");
  });

  form.reset();
});

// 🔹 Confirmar el cambio de PIN dentro del modal
confirmarCambioPin.addEventListener("click", () => {
  const pinActual = parseInt(document.getElementById("pinActual").value);
  const nuevoPin = parseInt(document.getElementById("nuevoPin").value);

  if (nuevoUsuario && nuevoUsuario.cambiarPinDesdeForm(pinActual, nuevoPin)) {
    alert("PIN cambiado con éxito ✅");
    modal.classList.add("hidden");
    document.getElementById("pinActual").value = "";
    document.getElementById("nuevoPin").value = "";
  } else {
    alert("El PIN actual es incorrecto ❌");
  }
});

// 🔹 Cerrar modal sin hacer nada
cerrarModal.addEventListener("click", () => {
  modal.classList.add("hidden");
});

Usuario2.bienvenido();
