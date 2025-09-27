import { defineStore } from "pinia"


export const useAuthStore = defineStore('auth', {
    state: () => {
        return {
            isAuth: false
        }
    },

    actions: {

        async checkToken() {
            const { data } = await useAsyncData('user',
                () => $fetch('http://localhost:3000/auth/check-token',
                    {
                        method: 'POST',
                        credentials: 'include'

                    }))
            console.log(data)
        }

    }
})

