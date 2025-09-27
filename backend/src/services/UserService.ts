import { AppError } from "../middlewares/errors";
import { UserRespository } from "../repositories/UserRepository";
import bcrypt from "bcryptjs";

export class UserService {
    private static instance: UserService
    private userRepo = new UserRespository()

    static getInstance() {
        if (!this.instance) {
            this.instance = new UserService()
        }
        return this.instance
    }

    async register(name: string, email: string, password: string) {

        const existsUser = await this.findUserByEmail(email)
        if (existsUser) {
            throw new AppError(409, 'user already created')
        }

        const passwordHash = await bcrypt.hash(password, 10)
        return this.userRepo.createUser({ name, email, password: passwordHash })
    }

    async login(email: string, password: string) {
        const user = await this.findUserByEmail(email)
        if (!user) {
            throw new AppError(404, 'User not found')
        }

        const matchPassword = await bcrypt.compare(password, user.password)
        if (!matchPassword) {
            throw new AppError(401, 'Invalid Password')
        }
        return user
    }

    async findUserByEmail(email: string) {
        return this.userRepo.findByEmail(email)
    }
}