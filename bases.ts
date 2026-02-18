
 export interface Usuario{
readonly id:number
nombre:string
apellido?:string
edad:number
email:string
telefono:string | number
direccion:string
}

function crearUsuario(usuario:Usuario):string{
    return `Usuario Creado ${usuario.nombre} con id ${usuario.id}
     y de Apellido ${usuario.apellido || "Sin apellido"}
    `;
}




const Usuario1:Usuario ={
id:1,
nombre:"Josue",
edad:27,
email:"jc13018955@gmail.com",
telefono:3321813268,
direccion:"Av. Ladron de guevara #2334"
}

let Usuario2:Usuario ={
id:2,
nombre:"Maria",
apellido:"Perez",
edad:30,
email:"maria.perez@gmail.com",
telefono:"3321813269",
direccion:"Calle Falsa #123"
}


console.log(crearUsuario(Usuario2));