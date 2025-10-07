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
        if (pinActual === this.#pin) {
            this.#pin = nuevoPin;
            return true;
        } else {
            return false;
        }
    }

   cambiarPinDesdeForm(pinActual, nuevoPin) {
  console.log("Pin Actual default", this.#pin);
  
  if (parseInt(pinActual) === this.#pin) {
    this.#pin = parseInt(nuevoPin);
    return true;
  } else {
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