import express from 'express'
import { startDatabase } from './config/connection'
import { startServer } from './server'
import { useRouter } from './routes'
import startMiddleware from './middlewares'
import { createServer } from 'http'
import SocketService from './config/socket';


const app = express()
const httpServer = createServer(app);
new SocketService(httpServer)


startDatabase()
startServer(app)
startMiddleware(app)

useRouter(app)

httpServer.listen(4000, () => {
    console.log('socket server connected')
})

export default app