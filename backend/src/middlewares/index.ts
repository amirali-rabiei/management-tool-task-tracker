import express, { Application } from 'express'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import cors from 'cors'
import path from 'path'

export default (app: Application) => {
    app.use(express.json())
    app.use(express.urlencoded({ extended: true }))
    app.use(cookieParser())
    dotenv.config()
    app.use(cors({ origin: 'http://localhost:3001', credentials: true }))
    app.use(express.static(path.join(__dirname, '../public')))
}
