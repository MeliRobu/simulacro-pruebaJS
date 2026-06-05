//Gestión de sesión local 

let userLoged = null; // variable global para almacenar el usuario logueado, inicialmente es null porque no hay ningún usuario logueado

export const isAuthenticated = () => {
    return userLoged !== null;

} // funcion para verificar si el usuario está autenticado, devuelve true si userLoged no es null, lo que significa que 
// hay un usuario logueado, de lo contrario devuelve false.

export const saveUser = (user) =>{
    userLoged = user; // asigna el usuario logueado a la variable global userLoged
    localStorage.setItem('session', JSON.stringify(user));
}// función para guardar el usuario en el almacenamiento local del navegador, utiliza localStorage.setItem 
// para almacenar el usuario como una cadena JSON bajo la clave 'session'.
//  JSON.stringify convierte el objeto user a una cadena JSON para que pueda ser almacenada correctamente.

export const getUser = () =>{
    userLoged = JSON.parse(localStorage.getItem('session')); // obtiene el usuario almacenado en localStorage bajo la clave 'session'
    //  y lo asigna a la variable global userLoged
    return userLoged; // devuelve el usuario logueado
}

export const removeUser =() =>{
    userLoged = null; // limpia la variable global userLoged
    localStorage.removeItem('session');
}//función para eliminar el usuario del almacenamiento local, utiliza localStorage.removeItem 
// para eliminar la clave 'session' y su valor asociado, lo que efectivamente cierra la sesión del usuario.
