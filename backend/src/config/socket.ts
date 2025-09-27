import { NotificationService } from '../services/NotificationService';
import { CommentService } from './../services/CommentService';
import { TaskService } from './../services/TaskService';
import { Server } from "socket.io";
import { Server as HttpServer } from 'http'
import { ProjectService } from "../services/ProjectService";
import { ProjectMemberService } from '../services/ProjectMemberService';

const taskService = TaskService.getInstance()
const projectMember = ProjectMemberService.getInstance()
const commentService = CommentService.getInstance()


export default class SocketService {
    private io: Server
    private notificationService = NotificationService.getInstance()

    constructor(server: HttpServer) {
        this.io = new Server(server, {
            cors: {
                origin: 'http://localhost:3001'
            }
        })
        this.registerEvents()
    }

    private registerEvents() {
        this.io.on('connection', (socket) => {
            console.log(`user: ${socket.id} connected`)

            socket.on('register', (userId) => {
                socket.join(`user_${userId}`)
                console.log(`user_${userId}`)
            })


            socket.on('joinProject', (projectId) => {
                socket.join(String(projectId))
                console.log(String(projectId))
            })



            socket.on('taskCreated', async (data) => {
                try {
                    console.log(data)
                    const result = await taskService.createTask(data)
                    this.io.to(String(data.projectId)).emit('taskCreated', result)

                    const s = await this.io.in(`user_${data.userId}`).fetchSockets()
                    console.log(s.length)
                    const notitficationPayload = {
                        message: `you are added to this task`,
                        userId: data.userId,
                    }
                    if (s.length > 0) {
                        this.io.to(`user_${data.userId}`).emit('notification', 'you are added to task')
                        this.notificationService.addNotification(notitficationPayload)
                    } else {
                        this.notificationService.addNotification(notitficationPayload)

                    }

                } catch (error) {
                    console.log(error)
                    this.io.to(String(data.projectId)).emit('error', { message: 'Failed to create taskj' })
                }
            })

            socket.on('taskUpdated', async (data) => {
                try {
                    const result = await taskService.updateTaskById('cmf2q7a6s00093rebcy8cpwyd', data)
                    this.io.to('1').emit('taskUpdated', result)
                } catch (error) {
                    this.io.to('1').emit('error', { message: 'Failed to update taskj' })
                }
            })


            socket.on('taskDeleted', async (data) => {
                try {
                    const result = await taskService.deleteTask(data.taskId)
                    this.io.to('1').emit('taskUpdated', result)
                } catch (error) {
                    this.io.to('1').emit('error', { message: 'Failed to delete taskj' })
                }
            })


            socket.on('memberAdded', async (data) => {
                try {
                    const result = await projectMember.addMember(data)
                    this.io.to('1').emit('memberAdded', result)
                } catch (error) {
                    this.io.to('1').emit('error', { message: 'Failed to add member' })

                }
            })

            socket.on('memberRoleChanged', async (data) => {
                try {
                    const result = await projectMember.changeMemberRole(data.projectId, data.memberId, data.role)
                    this.io.to('1').emit('memberRoleChanged', result)
                } catch (error) {
                    this.io.to('1').emit('error', { message: 'Failed to member role' })
                }
            })

            socket.on('memberRemoved', async (data) => {
                try {
                    const result = await projectMember.removeMember(data.userEmail, data.projectId)
                    this.io.to('1').emit('memberRemoved', result)
                } catch (error) {
                    this.io.to('1').emit('error', { message: 'Failed to remove member' })
                }
            })

            socket.on('taskRoom', () => {
                socket.join('cmf2thryc0001xhflqgxlgrta')
            })

            socket.on('addComment', async (data) => {
                const result = await commentService.addComment(data)
                this.io.to('cmf2thryc0001xhflqgxlgrta').emit('addComment', result)
            })

            socket.on('fetchComment', async (data) => {
                const result = await commentService.fetchComment(data)
                this.io.to('cmf2thryc0001xhflqgxlgrta').emit('fetchComment', result)
            })

        })
    }
}
