import express, { NextFunction, Request, Response } from 'express'
import jwt, { JwtPayload } from 'jsonwebtoken'
import { AppError } from './errors'


export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {

    const refreshToken = req.cookies.refreshToken
    const accessToken = req.cookies.accessToken

    try {

        if (!refreshToken) {
            throw new AppError(401, 'Token not found')
        }


        jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET as string, (err: unknown, decode: any) => {
            const error = err as Error
            if (err) {
                if (error.name === 'TokenExpiredError') {

                    throw new AppError(401, 'unauth')
                }

            }

            if (typeof decode === 'object') {
                req.user = decode
                next()
            }

        })


    } catch (err: unknown) {
        const error = err as Error
        if (error instanceof AppError) {
            return res.status(error?.status).json({ error: error?.message })
        }
    }
}

export const authorizeRoles = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {

        try {

            const token = req.cookies.refreshToken
            if (!token) {
                throw new AppError(401, 'Token not found')
            }

            const decode = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET as string) as JwtPayload


            if (!roles.includes(decode?.role)) {
                throw new AppError(400, 'access denied')
            }
            next()


        } catch (err: unknown) {

            const error = err as Error
            if (error instanceof AppError) {
                return res.status(error?.status).json({ error: error?.message })
            }

            res.status(500).json({ error: error.message })

        }
    }
}