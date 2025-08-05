// url 
// http/ images/save
// http/ images/all
// http/ images/delete{id} 
import axios from "axios"

export const BASE_URL ="http://localhost:8080/images";
const myAxios=axios.create({
baseURL:BASE_URL,
})
export {myAxios};