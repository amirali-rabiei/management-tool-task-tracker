import { Database } from "./db"


export const startDatabase = async () => {
    try {
        await Database.getInstance().$connect()
        console.log('connected to database')
    } catch (error) {
        throw error
    }
}