import axios from "axios"

// const BASE_URL = "http://127.0.0.1:8000/"
const BASE_URL = "http://192.168.1.4:8000/"
// const BASE_URL = "http://192.168.106.1:8000/"

export const endpoints = {
    "room-groups": "/room-groups/",
    "room-types": "/room-types/",
    'register': "/users/"
}

export default axios.create({
    baseURL: BASE_URL
})