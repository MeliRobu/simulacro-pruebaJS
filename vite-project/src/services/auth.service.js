import { getUsersData } from "./endpoint";

export const loginUser = async (email, password) =>{
// const user = users.find(u => u.email === email && u.password === password);
    const users = await getUsersData()
    console.log(users);
    const userLoged = users.find(user => user.email === email && user.password === Number(password));
    if(!userLoged) {
        console.log("Usuario o contraseña incorrectos");
        return null;
    }
    return userLoged;
}
