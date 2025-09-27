import axios from "axios";

export default defineNuxtPlugin(nuxtApp => {
    const api = axios.create({
        baseURL: 'http://localhost:3000',
        withCredentials: true
    })

    nuxtApp.provide('api', api)
})