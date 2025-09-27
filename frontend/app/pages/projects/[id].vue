<script setup>


import { io } from "socket.io-client"
import { onMounted, onBeforeUnmount } from 'vue' // Import from 'vue'
import { useRoute, useNuxtApp } from '#app'

definePageMeta({
    middleware: 'auth'
})

const router = useRoute()
const { $api } = useNuxtApp()

// Use a single, persistent Socket.IO instance. A Nuxt plugin is a better long-term solution.
// For now, this approach keeps it inside the component but manages it properly.
let socket = null

const role = ref()
const userEmail = ref()
const task = ref()
const members = ref()

onMounted(async () => {
    // Connect to Socket.IO and register listeners only when the component is mounted
    socket = io('http://localhost:4000/')
    socket.emit('joinProject', router.params.id)

    // Define the listener for task creation
    const handleTaskCreated = (data) => {
        console.log('Task created:', data)
        // A better way to display data than document.writeln()
    }

    // Register the listener
    socket.on('taskCreated', handleTaskCreated)

    // Define and register the error listener
    const handleError = (data) => {
        console.error('Socket error:', data.message)
    }
    socket.on('error', handleError)

    // Cleanup function for API calls
    const r = await $api.get(`/projects/${router.params.id}`)
    const t = await $api.get(`/projects/${router.params.id}/task`)
    task.value = t.data
    members.value = r.data.members
})

// Clean up listeners and disconnect before the component is unmounted
onBeforeUnmount(() => {
    if (socket) {
        socket.off('taskCreated')
        socket.off('error')
        socket.disconnect()
    }
})

const handleAddMember = async () => {
    const r = await $api.post(`/projects/${router.params.id}/members`, { userEmail: userEmail.value, role: role.value })
    console.log(r.data)
}

const title = ref()
const description = ref()
const status = ref()
const priority = ref()
const dueDate = ref()
const userId = ref()

const handleAddTask = () => {
    if (socket) {
        const data = {
            title: title.value,
            description: description.value,
            status: status.value,
            priority: priority.value,
            dueDate: new Date(dueDate.value).toISOString(),
            userId: 3,
            projectId: Number(router.params.id)
        }
        socket.emit('taskCreated', data)
    }
}



</script>

<style>
table,
tr {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid;
}
</style>

<template>
    <div>
        welcome to project {{ router.params.id }}

        <table>
            <tr>
                <td>done</td>
                <td>pending</td>
                <td>inProgress</td>
            </tr>
            <tr v-for="t in task" :key="t">
                <td>{{ t.status === 'done' ? t.status : null }}</td>
                <td>{{ t.status === 'pending' ? t.status : '' }}</td>
            </tr>
        </table>

        <!-- <div v-for="t in task" :key="t">
            <h3>{{ t.title }}</h3>
            <p>{{ t.status }}</p>
            <table>
                <tr>
                    <td>a</td>
                </tr>
            </table>
        </div> -->

        <div>

            <input type="text" placeholder="role" v-model="role">
            <input type="text" placeholder="userEmail" v-model="userEmail">
            <button @click="handleAddMember">add</button>
        </div>

        <hr>
        <div>

            <input type="text" placeholder="title" v-model="title">
            <input type="text" placeholder="description" v-model="description">
            <input type="text" placeholder="status" v-model="status">
            <input type="text" placeholder="priority" v-model="priority">
            <input type="datetime-local" placeholder="dueDate" v-model="dueDate">
            <select name="" id="" v-model="userId">
                <option value="" disabled>Not Selected</option>
                <option :value="m.user.id" v-for="m in members" :key="m.name">{{ m.user.name }}</option>
            </select>


            <button @click="handleAddTask">add task</button>

        </div>


    </div>
</template>