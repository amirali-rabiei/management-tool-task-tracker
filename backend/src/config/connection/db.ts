import { PrismaClient } from "@prisma/client";


export const prisma = new PrismaClient()

export class Database {
    private static instance: PrismaClient

    private constructor() { }

    static getInstance(): PrismaClient {
        if (!Database.instance) {
            Database.instance = new PrismaClient()
        }
        return this.instance
    }
}


