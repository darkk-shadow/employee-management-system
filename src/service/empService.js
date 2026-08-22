import axios from "axios";
import api from "../api/Api";



export let getEmployees = async ()=>{
    try {
        let res = await api.get("/employee")
        return res.data
    } catch (error) {
        console.log(error);
    }
}

export let createEmployee = async (payload)=>{
    try {
        await axios.post("http://localhost:3000/employee",payload)
    } catch (error) {
        console.log(error);
    }
}

// /employee/${id}
// /api/delete/${id}

export let deleteEmployee = async (id)=>{
    try {
        await api.delete(`/employee/${id}`)
    } catch (error) {
        console.log(error);
        
    }
}