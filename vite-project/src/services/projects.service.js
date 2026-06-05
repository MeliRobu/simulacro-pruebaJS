import {endpointBase} from "./endpoint.js";
// AQUI VA EL CRUD
//METODOS POST PARCH Y DELETE
//YA EL GET ESTÁ EN EL ENDPOINT.JS

const validateResponses = (eachResponse) => {
    if (!eachResponse.ok) {
        throw new Error('Error fetching data');
    }
    return eachResponse.json();
}

export const createProject = async (projectData) => {
    try {
        const response = await fetch(`${endpointBase}projects`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(projectData)
        });
        return await validateResponses(response);
    } catch (error) {
        console.error('Error creating project:', error);
        throw error;
    }
};

export const updateProject = async (projectId, updatedData) => {
    try {
        const response = await fetch(`${endpointBase}projects/${projectId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedData)
        });
        return await validateResponses(response);
    } catch (error) {
        console.error('Error updating project:', error);
        throw error;
    }
};

export const deleteProject = async (projectId) => {
    try {
        const response = await fetch(`${endpointBase}projects/${projectId}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error('Error deleting project');
        }
        return null;
    } catch (error) {
        console.error('Error deleting project:', error);
        throw error;
    }
};

export const getAllProjects = async () => {
    try {
        const response = await fetch(`${endpointBase}projects`);
        return await validateResponses(response);
    } catch (error) {
        console.error('Error fetching projects:', error);
        throw error;
    }
};


