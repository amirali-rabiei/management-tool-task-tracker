import express, { Application } from 'express'


export const startServer = (app: Application): void => {
    app.listen(3000, (error?: Error) => {
        if (error) throw error.message
        console.log('connted to server')
    })
}