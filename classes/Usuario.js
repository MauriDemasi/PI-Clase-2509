export default class Usuario {
    //Propiedades privadas:
    #pin;

    //Constructor:
    constructor(nombre,email,edad,pin) {
        this.nombre = nombre;
        this.email = email;
        this.edad = edad;
        this.#pin = pin;
    }

    //Metodos Estaticos:
    static bienvenido() {
        alert("Bienvenido a la clase de POO, por favor registrese");
    }

    static crear (nombre,email,edad,pin) {
        return new Usuario(nombre,email,edad,pin);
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