
// Solicitud HTTP a un endpoint específico, 
// en este caso, el endpoint es "https://localhost:3000/"
// la informacion se obtiene del db.json , actuando como un servidor local

export const endpointBase = `http://localhost:3000/`;

const fetchBaseData = async (endpoint) => {
    const response = await fetch(`${endpointBase}${endpoint}`);
    if (!response.ok) {
        throw new Error("Failed to fetch data");
    }
    const data = await response.json() 
    return data
}

export const getUsersData = async()=>{
    const userData = await fetchBaseData("users");
    return userData
}

export const getProjectsData = async()=>{
    const projectsData = await fetchBaseData("projects")
    return projectsData
}


