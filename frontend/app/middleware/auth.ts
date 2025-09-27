export default defineNuxtRouteMiddleware((to) => {
    if (import.meta.client) {
        if (!localStorage.getItem('auth')) {
            return navigateTo('/login')
        }
    }
})