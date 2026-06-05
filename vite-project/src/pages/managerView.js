import { getUser, removeUser} from "../store/authStore.js";
import { getAllProjects, createProject, updateProject, deleteProject} from "../services/projects.service.js";
export const renderManager = async () => {
    const user = getUser(); // obtiene el usuario logueado del authStore
    const projects = await getAllProjects(); // obtiene todos los proyectos del servidor

    const managerView = document.getElementById("app");
    managerView.className = "min-h-screen bg-gray-50"; // fondo gris claro para toda la pantalla
    managerView.innerHTML = `
        <nav class="bg-purple-700 text-white px-8 py-4 flex justify-between items-center shadow-md">
            <h1 class="text-xl font-bold">Project Manager</h1>
            <div class="flex items-center gap-4">
                <span class="text-purple-200">Welcome, ${user.name}</span>
                <button id="createProjectBtn" class="bg-white text-purple-700 px-4 py-2 rounded-lg font-semibold hover:bg-purple-100 transition-colors cursor-pointer">
                    + New Project
                </button>
                <button id="logoutBtn" class="bg-purple-900 px-4 py-2 rounded-lg hover:bg-purple-800 transition-colors cursor-pointer">
                    Logout
                </button>
            </div>
        </nav>
        <div class="p-8">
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
                    ${projects.map(project => `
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
                            <td class="p-4 flex gap-2">
                                <button class="editProjectBtn bg-purple-100 text-purple-700 px-3 py-1 rounded-lg hover:bg-purple-200 transition-colors cursor-pointer" data-id="${project.id}">Edit</button>
                                <button class="deleteProjectBtn bg-red-100 text-red-600 px-3 py-1 rounded-lg hover:bg-red-200 transition-colors cursor-pointer" data-id="${project.id}">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
    initManager(); // inicializa los eventos de la vista
}

const initManager = () => {
    const logoutBtn = document.getElementById("logoutBtn");
    const createProjectBtn = document.getElementById("createProjectBtn");

    // evento de logout: limpia la sesión y redirige al login
    logoutBtn.addEventListener("click", () => {
        removeUser();
        window.location.hash = "#/login";
    });

    // evento de crear proyecto: abre el formulario vacío
    createProjectBtn.addEventListener("click", () => {
        showProjectForm();
    });

    // evento de eliminar proyecto: pide confirmación antes de borrar
    document.querySelectorAll(".deleteProjectBtn").forEach((btn) => {
        btn.addEventListener("click", async (event) => {
            const id = event.target.dataset.id;
            const confirmed = confirm("¿Estás seguro de que deseas eliminar este proyecto?");
            if (confirmed) {
                await deleteProject(id);
                await renderManager();
            }
        });
    });

    // evento de editar proyecto: abre el formulario con los datos del proyecto
    document.querySelectorAll(".editProjectBtn").forEach((btn) => {
        btn.addEventListener("click", (event) => {
            const id = event.target.dataset.id;
            showProjectForm(id);
        });
    });
}

const showProjectForm = async (id = null) => {
    let project = null;

    // si recibe un id, busca el proyecto para precargar los datos en el formulario
    if (id) {
        const projects = await getAllProjects();
        project = projects.find(p => p.id == id);
    }

    const app = document.getElementById("app");
    // agrega el modal encima de la vista actual
    app.innerHTML += `
        <div id="modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div id="modalContent" class="bg-white p-8 rounded-xl shadow-xl w-full max-w-md flex flex-col gap-4">
                <h2 class="text-xl font-bold text-purple-900">${id ? 'Edit Project' : 'Create Project'}</h2>
                <input type="text" id="projectName" placeholder="Name" value="${project ? project.name : ''}"
                    class="border border-purple-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                <input type="text" id="projectDescription" placeholder="Description" value="${project ? project.description : ''}"
                    class="border border-purple-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                <select id="projectStatus" class="border border-purple-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500">
                    <option value="In Progress" ${project?.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                    <option value="Done" ${project?.status === 'Done' ? 'selected' : ''}>Done</option>
                    <option value="Pending" ${project?.status === 'Pending' ? 'selected' : ''}>Pending</option>
                </select>
                <div class="flex gap-3">
                    <button id="saveProjectBtn" class="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors cursor-pointer font-semibold">Save</button>
                    <button id="cancelBtn" class="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer">Cancel</button>
                </div>
            </div>
        </div>
    `;

    // evento cancelar: cierra el modal y vuelve a la vista del manager
    document.getElementById("cancelBtn").addEventListener("click", () => {
        renderManager();
    });

    // evento guardar: crea o actualiza el proyecto según si tiene id
    document.getElementById("saveProjectBtn").addEventListener("click", async () => {
        const name = document.getElementById("projectName").value;
        const description = document.getElementById("projectDescription").value;
        const status = document.getElementById("projectStatus").value;

        if (id) {
            await updateProject(id, { name, description, status });
        } else {
            await createProject({ name, description, status, createdAt: new Date().toISOString() });
        }
        renderManager();
    });
}
/*
export const renderManager = async () => {
    const user = getUser();
    const projects = await getAllProjects();

    const managerView = document.getElementById("app");
    managerView.innerHTML = `
        <h1>Welcome, ${user.name}</h1>
        <nav>
            <a href="/manager">Projects</a>
            <a href="/users">Users</a>
            <a href="/reports">Reports</a>
            <button id="logoutBtn">Logout</button>
            <button id="createProjectBtn">Create New Project</button>
        </nav>
        <div id="projectsContainer">
            <table>
                <tr>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Actions</th>
                    <th>Status</th>
                </tr>
                ${projects.map(project => `
                    <tr>
                        <td>${project.name}</td>
                        <td>${project.description}</td>
                        <td>
                            <button class="editProjectBtn" data-id="${project.id}">Edit</button>
                            <button class="deleteProjectBtn" data-id="${project.id}">Delete</button>
                        </td>
                        <td>${project.status}</td>
                    </tr>
                `).join('')}

            </table>
        </div>
    `;
    initManager();
}

const initManager = () => {
    const logoutBtn = document.getElementById("logoutBtn");
    const createProjectBtn = document.getElementById("createProjectBtn");
    logoutBtn.addEventListener("click", () => {
        removeUser();
        window.location.hash = "#/login";
    });
    createProjectBtn.addEventListener("click", () => {
        showProjectForm();
    });
    //eliminar proyecto
    document.querySelectorAll(".deleteProjectBtn").forEach((btn) => {
        btn.addEventListener("click", async (event) => {
            const id = event.target.dataset.id;
            const confirmed = confirm("¿Estás seguro de que deseas eliminar este proyecto?");
            if (confirmed) {
                await deleteProject(id);
                await renderManager();
            }
        });
    });
    // editar proyecto
    document.querySelectorAll(".editProjectBtn").forEach((btn) => {
        btn.addEventListener("click", (event) => {
            const id = event.target.dataset.id;
            showProjectForm(id);
        });
        });
}

const showProjectForm = async (id = null) => {
    let project = null;

    if (id) {
        const projects = await getAllProjects();
        project = projects.find(p => p.id == id);
    }

    const app = document.getElementById("app");
    app.innerHTML += `
        <div id="modal">
            <div id="modalContent">
                <h2>${id ? 'Edit Project' : 'Create Project'}</h2>
                <input type="text" id="projectName" placeholder="Name" value="${project ? project.name : ''}" />
                <input type="text" id="projectDescription" placeholder="Description" value="${project ? project.description : ''}" />
                <select id="projectStatus">
                    <option value="In Progress" ${project?.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                    <option value="Done" ${project?.status === 'Done' ? 'selected' : ''}>Done</option>
                    <option value="Pending" ${project?.status === 'Pending' ? 'selected' : ''}>Pending</option>
                </select>
                <button id="saveProjectBtn">Save</button>
                <button id="cancelBtn">Cancel</button>
            </div>
        </div>
    `;

    // Cancelar
    document.getElementById("cancelBtn").addEventListener("click", () => {
        renderManager();
    });

    // Guardar
    document.getElementById("saveProjectBtn").addEventListener("click", async () => {
        const name = document.getElementById("projectName").value;
        const description = document.getElementById("projectDescription").value;
        const status = document.getElementById("projectStatus").value;

        if (id) {
            await updateProject(id, { name, description, status });
        } else {
            await createProject({ name, description, status, createdAt: new Date().toISOString() });
        }
        renderManager();
    });
}
    */