import axios from "axios"


// const BASE_URL = "http://127.0.0.1:8000/";
// const BASE_URL = "http://192.168.1.4:8000/";
// const BASE_URL  = "http://192.168.1.3:8000/";
const BASE_URL = "http://192.168.2.10:8000/";


export const endpoints = {
    "room-groups": "/room-groups/",
    "room-types": "/room-types/",
    'register': "/users/register/",
    'login': "/users/login/",
    'current-user': "/users/current-user/",
    "rooms": (typeId) => {
        return `/room-types/${typeId}/rooms/`
    },
    "date_busy": (typeId) => {
        return `/room-types/${typeId}/date_busy/`
    },
    "services": "/services/",
    "bookings": "/bookings/",
    "payments": "/payments/vnpay-create/",
    "payments-update": "/payments/vnpay-update/",
}

export const authAPIs = (token) => {
    return axios.create({
        baseURL: BASE_URL,
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
}

export default axios.create({
    baseURL: BASE_URL
})