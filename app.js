import Usuario2 from "./classes/Usuario2.js";

const form = document.getElementById("form");
const nombreInput = document.getElementById("nombre");
const emailInput = document.getElementById("email");
const edadInput = document.getElementById("edad");
const output = document.getElementById("output");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = nombreInput.value.toString();
  const email = emailInput.value.toString();
  const edad = parseInt(edadInput.value);

  const nuevoUsuario = Usuario2.crear(nombre, email, edad);

  output.classList.remove("hidden");
  output.innerHTML = `
    <div class="max-w-sm mx-auto shadow-lg rounded-lg overflow-hidden">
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
  btnCambiarPin.addEventListener("click", () => {
    nuevoUsuario.cambiarPin();
  });

  form.reset();
});

Usuario2.bienvenido();
