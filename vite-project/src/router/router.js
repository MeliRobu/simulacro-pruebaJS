import {isAuthenticated, getUser} from '../store/authStore.js';
import {renderLogin} from '../pages/logInView.js';
import {renderManager} from '../pages/managerView.js';
import {renderCollaborator} from '../pages/collaboratorView.js';
/*
window.location.hash para leer la URL
hashchange para escuchar cambios
routeChanged para decidir qué vista mostrar
initRouter para inicializar todo
*/

const routes ={
    '#/login': renderLogin,
    '#/manager': renderManager,
    '#/collaborator': renderCollaborator
}

const routeChanged = () => {
    const hash = window.location.hash; // obtiene el fragmento de la URL después del símbolo #, que se utiliza para determinar qué vista mostrar

    if (!isAuthenticated()) {
        window.location.hash = '#/login'; // si el usuario no está  autenticado, cambia el fragmento de la URL a '#/login' para redirigir al usuario a la vista de inicio de sesión
        routes['#/login']() ; // llama a la función renderLogin 
        // para mostrar la vista de inicio de sesión
        return;
    } else {
        const user = getUser(); // obtiene el usuario logueado
        if (user.role === 'manager'){
            routes['#/manager'](); // si el rol del usuario es 'manager', muestra la vista del gerente
        }
        else if (user.role === 'collaborator') {
            routes['#/collaborator'](); // si el rol del usuario es 'collaborator', muestra la vista del colaborador
        } 
    }
}

export const initRouter = () => {
    window.addEventListener('hashchange', routeChanged); // agrega un event listener para escuchar cambios en el fragmento de la URL, 
    // y llama a routeChanged cada vez que cambie
    routeChanged(); // llama a routeChanged para mostrar la vista inicial basada en el estado de autenticación del usuario
}



