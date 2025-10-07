export default class Usuario2 {
    //Propiedades privadas:
    #pin = 1234;

    //Constructor:
    constructor(nombre,email,edad) {
        this.nombre = nombre;
        this.email = email;
        this.edad = edad;
       
    }

    //Metodos Estaticos:
    static bienvenido() {
        alert("Bienvenido a la clase de POO, por favor registrese");
    }

    static crear (nombre,email,edad) {
        return new Usuario2(nombre,email,edad);
    }

    cambiarPin(pinActual,nuevoPin) {
         pinActual = parseInt(prompt("Ingrese su pin actual:"));
        if (pinActual === this.#pin) {
            nuevoPin = prompt("Ingrese su nuevo pin:");
            this.#pin = nuevoPin;
            alert("Pin cambiado con exito");
            return true;
        } else {
            alert("El pin actual es incorrecto");
            return false;
        }
    }

    //Metodos de instancia:
    mostrarInfo(elemento = document.createElement("div")) {
        return elemento.innerHTML = `
        <p class="text-gray-300 text-base">Nombre: ${this.nombre}</p>
        <p class="text-gray-300 text-base">Email: ${this.email}</p>
        <p class="text-gray-300 text-base">Edad: ${this.edad}</p>
        `;
    
    }
}