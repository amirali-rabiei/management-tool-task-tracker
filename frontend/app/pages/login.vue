<script setup>

const { $api } = useNuxtApp()



const email = ref()
const password = ref()

const handleForm = async () => {
    const r = await $api.post('/auth/login', { email: email.value, password: password.value })

    console.log(r.data)

    if (import.meta.client) {
        localStorage.setItem("auth", "true")
    }
}

</script>

<template>
    <div>
        login page

        <input v-model="email" type="text" placeholder="email">
        <input v-model="password" type="text" placeholder="password">
        <button @click="handleForm">Login</button>
    </div>
</template>