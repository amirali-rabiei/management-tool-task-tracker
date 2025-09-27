import jwt from 'jsonwebtoken';
import { IRegister } from "../interfaces/user.interface";
import { AppError } from "../middlewares/errors";
import { UserService } from "../services/UserService";
import { Request, Response } from 'express'
import { generateAccessToken, generateRefreshToken } from "../utiles/jwt";


const userService = UserService.getInstance()
export class AuthController {
    static async register(req: Request, res: Response) {
        try {
            const { name, email, password }: IRegister = req.body

            await userService.register(name, email, password)

            return res.status(201).json({ message: "user created" })
        } catch (err: unknown) {
            if (err instanceof AppError) {
                return res.status(err.status).json({ message: err.message })
            }
            const error = err as Error
            return res.status(500).json({ error: error.message })
        }
    }

    static async login(req: Request, res: Response) {
        try {

            const { email, password } = req.body

            const user = await userService.login(email, password)

            const accessToken = generateAccessToken({ name: user.name, email: user.email })
            const refreshToken = generateRefreshToken({ id: user.id, email: user.email })
            res.cookie('accessToken', accessToken, {
                secure: true,
                httpOnly: true,
                sameSite: 'strict',

            })

            res.cookie('refreshToken', refreshToken, {
                secure: true,
                httpOnly: true,
                sameSite: 'strict'
            })


            return res.status(200).json({ message: "user logined" })


        } catch (err: unknown) {
            if (err instanceof AppError) {
                return res.status(err.status).json({ message: err.message })
            }
            const error = err as Error
            return res.status(500).json({ error: error.message })
        }
    }

    static async checkToken(req: Request, res: Response) {
        const token = req.cookies
        console.log(token)
        // try {

        //     jwt.verify(token, process.env.REFRESH_TOKEN_SECRET as string, (err: any, decode: any) => {
        //         if (err) {
        //             console.log(err)
        //         }

        //         console.log(decode)

        //         // const payload = {
        //         //     name: decode.name,
        //         //     email: decode.email
        //         // }

        //         // const accessToken = generateAccessToken(payload)
        //         // console.log(req.user)
        //     })

        // } catch (error) {

        // }
    }
}