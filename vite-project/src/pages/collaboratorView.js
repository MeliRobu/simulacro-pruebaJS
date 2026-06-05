import { getUser, removeUser } from "../store/authStore.js";
import { getAllProjects, updateProject } from "../services/projects.service.js";
export const renderCollaborator = async () => {
    const user = getUser(); // obtiene el usuario logueado del authStore
    const allProjects = await getAllProjects(); // obtiene todos los proyectos del servidor
    
    // filtra solo los proyectos asignados al collaborator actual
    const myProjects = allProjects.filter(project => project.assignedTo === Number(user.id));

    const app = document.getElementById("app");
    app.className = "min-h-screen bg-gray-50";
    app.innerHTML = `
        <nav class="bg-purple-700 text-white px-8 py-4 flex justify-between items-center shadow-md">
            <h1 class="text-xl font-bold">Project Manager</h1>
            <div class="flex items-center gap-4">
                <span class="text-purple-200">Welcome, ${user.name}</span>
                <button id="logoutBtn" class="bg-purple-900 px-4 py-2 rounded-lg hover:bg-purple-800 transition-colors cursor-pointer">
                    Logout
                </button>
            </div>
        </nav>
        <div class="p-8">
            <h2 class="text-2xl font-bold text-purple-900 mb-6">My Projects (${myProjects.length})</h2>
            <table class="w-full bg-white rounded-xl shadow overflow-hidden">
                <thead class="bg-purple-600 text-white">
                    <tr>
                        <th class="p-4 text-left">Name</th>
                        <th class="p-4 text-left">Description</th>
                        <th class="p-4 text-left">Status</th>
                        <th class="p-4 text-left">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${myProjects.map(project => `
                        <tr class="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                            <td class="p-4 font-medium">${project.name}</td>
                            <td class="p-4 text-gray-600">${project.description}</td>
                            <td class="p-4">
                                <span class="px-3 py-1 rounded-full text-sm font-medium
                                    ${project.status === 'Done' ? 'bg-green-100 text-green-700' : 
                                    project.status === 'In Progress' ? 'bg-yellow-100 text-yellow-700' : 
                                    'bg-gray-100 text-gray-700'}">
                                    ${project.status}
                                </span>
                            </td>
                            <td class="p-4 flex gap-2 items-center">
                                <select class="statusSelect border border-purple-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-500" data-id="${project.id}">
                                    <option value="Pending" ${project.status === 'Pending' ? 'selected' : ''}>Pending</option>
                                    <option value="In Progress" ${project.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                                    <option value="Done" ${project.status === 'Done' ? 'selected' : ''}>Done</option>
                                </select>
                                <button class="updateStatusBtn bg-purple-100 text-purple-700 px-3 py-2 rounded-lg hover:bg-purple-200 transition-colors cursor-pointer" data-id="${project.id}">
                                    Update
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;

    initCollaborator(); // inicializa los eventos de la vista
}

const initCollaborator = () => {
    // evento de logout: limpia la sesión y redirige al login
    document.getElementById("logoutBtn").addEventListener("click", () => {
        removeUser();
        window.location.hash = "#/login";
    });

    // evento de actualizar estado: envía el nuevo estado al servidor
    document.querySelectorAll(".updateStatusBtn").forEach(btn => {
        btn.addEventListener("click", async (event) => {
            const id = event.target.dataset.id;
            const select = document.querySelector(`.statusSelect[data-id="${id}"]`);
            const status = select.value;
            await updateProject(id, { status });
            await renderCollaborator();
        });
    });
}

/*

export const renderCollaborator = async () => {
    const user = getUser();
    const allProjects = await getAllProjects();
    
    // Solo los proyectos asignados al collaborator
    const myProjects = allProjects.filter(project => project.assignedTo === Number(user.id));

    const app = document.getElementById("app");
    app.innerHTML = `
        <nav>
            <span>Welcome, ${user.name}</span>
            <button id="logoutBtn">Logout</button>
        </nav>
        <h1>My Projects (${myProjects.length})</h1>
        <div id="projectsContainer">
            <table>
                <tr>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
                ${myProjects.map(project => `
                    <tr>
                        <td>${project.name}</td>
                        <td>${project.description}</td>
                        <td>${project.status}</td>
                        <td>
                            <select class="statusSelect" data-id="${project.id}">
                                <option value="Pending" ${project.status === 'Pending' ? 'selected' : ''}>Pending</option>
                                <option value="In Progress" ${project.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                                <option value="Done" ${project.status === 'Done' ? 'selected' : ''}>Done</option>
                            </select>
                            <button class="updateStatusBtn" data-id="${project.id}">Update</button>
                        </td>
                    </tr>
                `).join('')}
            </table>
        </div>
    `;

    initCollaborator();
}

const initCollaborator = () => {
    // Logout
    document.getElementById("logoutBtn").addEventListener("click", () => {
        removeUser();
        window.location.hash = "#/login";
    });

    // Actualizar estado
    document.querySelectorAll(".updateStatusBtn").forEach(btn => {
        btn.addEventListener("click", async (event) => {
            const id = event.target.dataset.id;
            const select = document.querySelector(`.statusSelect[data-id="${id}"]`);
            const status = select.value;
            await updateProject(id, { status });
            renderCollaborator();
        });
    });
}
*/