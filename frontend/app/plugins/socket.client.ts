import { io } from "socket.io-client"

export default defineNuxtPlugin(nuxtApp => {
    const socket = io('http://localhost:4000')

    nuxtApp.provide('socket', socket)
})