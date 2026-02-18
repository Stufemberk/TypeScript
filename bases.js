"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function crearUsuario(usuario) {
    return `Usuario Creado ${usuario.nombre} con id ${usuario.id}
     y de Apellido ${usuario.apellido || "Sin apellido"}
    `;
}
const Usuario1 = {
    id: 1,
    nombre: "Josue",
    edad: 27,
    email: "jc13018955@gmail.com",
    telefono: 3321813268,
    direccion: "Av. Ladron de guevara #2334"
};
console.log(crearUsuario(Usuario1));
//# sourceMappingURL=bases.js.map