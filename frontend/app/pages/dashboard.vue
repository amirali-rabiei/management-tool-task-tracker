<script setup>

definePageMeta({
    middleware: 'auth'
})

const { $api } = useNuxtApp()

const proejcts = ref()
onMounted(async () => {
    const r = await $api.get('/projects')
    proejcts.value = r.data
})

const name = ref()
const description = ref()

const handleProject = async () => {
    const r = await $api.post('/projects', { name: name.value, description: description.value })
    console.log(r.data)
}

</script>

<template>
    <div>
        dashboard

        <input type="text" v-model="name">
        <input type="text" v-model="description">
        <button @click="handleProject">create project</button>
        <hr>
        <br>

        <div v-for="project in proejcts" :key="project.id">
            <NuxtLink :to="`/projects/${project.project.id}`">{{ project.project.name }}</NuxtLink>
        </div>
    </div>

</template>