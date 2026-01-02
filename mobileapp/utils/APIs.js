import axios from "axios"

// const BASE_URL = "http://127.0.0.1:8000/"
// const BASE_URL = "http://192.168.1.4:8000/"
const BASE_URL = "http://192.168.106.1:8000/"

export const endpoints = {
    "rooms": "/rooms/",
    "roomTypes": "/room-types/",
    "roomTypeDetails": id => {`/room-types/${id}/details/`}
}

export default axios.create({
    baseURL: BASE_URL
})