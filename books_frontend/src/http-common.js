import axios from 'axios'

export default axios.create({
    baseURL: "http://localhost:8080",
    timeout: 50000,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
        "Acces-Control-Allow-Credentials": true
    }
})