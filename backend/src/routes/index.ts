import { Application } from 'express'
import { router } from './routes'

export const useRouter = (app: Application): void => {
    app.use('/', router)
}