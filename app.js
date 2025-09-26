import Usuario from "./classes/Usuario.js";

const form = document.getElementById("form");
const nombreInput = document.getElementById("nombre");
const emailInput = document.getElementById("email");
const edadInput = document.getElementById("edad");
const output = document.getElementById("output");


form.addEventListener("submit", (e) => {
    e.preventDefault();

    // console.log(nombreInput.value);
    // console.log(emailInput.value);
    // console.log(edadInput.value);
    // console.log(output);

    const nombre = nombreInput.value.toString();
    const email = emailInput.value.toString();
    const edad = parseInt(edadInput.value);

    const nuevoUsuario = Usuario.crear(nombre, email, edad, 1234);

    //Quitamos la clase hidden del div output
    output.classList.remove("hidden");

    //Mostramos la info en el HTML con estilos de TailwindCSS
    output.innerHTML = `
        <div class="max-w-sm mx-auto bg-white shadow-lg rounded-lg overflow-hidden"></div>
            <div class="px-2 py-2">
                <h2 class="text-xl font-bold mb-2">Información del Usuario</h2>
                <p class="text-gray-300 text-base">${nuevoUsuario.mostrarInfo()}</p>
            </div>
        </div>
    `;

    form.reset();
});

Usuario.bienvenido();

//const usuario1 = Usuario.crear("Juan", "juan@example.com", 25, 1234);

//console.log(usuario1.mostrarInfo());
