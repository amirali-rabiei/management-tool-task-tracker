import { prisma } from "../config/connection/db";
import { IRegister } from "../interfaces/user.interface";

export class UserRespository {
    async createUser(data: IRegister) {
        return prisma.user.create({ data })
    }

    async findByEmail(email: string) {
        return prisma.user.findFirst({ where: { email } })
    }

    async findById(id: any) {
        return prisma.user.findFirst({ where: id  })
    }
}