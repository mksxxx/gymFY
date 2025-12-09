import api from './api'


export const login = async(email,senha) =>{
  return await api.post("/login", {email, senha})
}

