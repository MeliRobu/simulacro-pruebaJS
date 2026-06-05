import {saveUser} from '../store/authStore.js';
import {loginUser} from '../services/auth.service.js';

export const renderLogin = () => {
    const app = document.getElementById('app');
    app.className = "min-h-screen bg-purple-300 grid  items-center justify-center";
    app.innerHTML = `
        <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
            <h2 class="text-2xl font-bold text-purple-900 text-center mb-6">LOGIN</h2>
        <form id="loginForm" class="flex flex-col gap-4">
            <input type="email" id="email" placeholder="Email" required class="border border-purple-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
            <input type="password" id="password" placeholder="Password" required class="border border-purple-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
            <button type="submit" class="bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-pink-400">Login</button>
            
            <p id="errorMsg" class="text-red-500 text-center hidden"></p>
        </form>`

        initLogin();
}

export const initLogin = () => {
    const form = document.getElementById('loginForm');
    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const email = document.getElementById('email').value.trim().toLowerCase();
        const password = document.getElementById('password').value.trim();
        const user = await loginUser(email, password);
        if (user) {
            saveUser(user);
            window.location.hash = user.role === 'manager' ? '#/manager' : '#/collaborator';
        }
        else   {
            const errorMsg = document.getElementById('errorMsg');
            errorMsg.innerHTML = "<strong>Usuario o contraseña incorrectos</strong>";// o text content si no quieres interpretar HTML   
            errorMsg.classList.remove('hidden');
}
    });
}
