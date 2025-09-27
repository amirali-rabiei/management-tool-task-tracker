import { AuthController } from '../controllers/authController';
import { Router } from 'express'
import { authMiddleware, authorizeRoles } from '../middlewares/authMiddleware';
import { TaskController } from '../controllers/taskController';
import { ProjectController } from '../controllers/projectController';
import { ProjectMemberController } from '../controllers/projectMemberController';
import path from 'path';
import { CommentController } from '../controllers/commentController';
import { NotificationController } from '../controllers/notificationController';
import { AttachmentController } from '../controllers/attachmentController';
import multer from 'multer';
import { DashboardController } from '../controllers/dashboardController';
export const router = Router()


// auth endpoint

router.post('/auth/register', AuthController.register)
router.post('/auth/login', AuthController.login)
router.post('/auth/check-token', AuthController.checkToken)


// project endpoint

router.post('/projects', authMiddleware, ProjectController.createProject)
router.get('/projects', authMiddleware, ProjectController.fetchProject)
router.get('/projects/:id', ProjectController.fetchOnProject)
router.put('/projects/:id', authMiddleware, ProjectController.updateProject)
router.delete('/projects/:id', authMiddleware, ProjectController.deleteProject)


// project member endpoint

router.post('/projects/:id/members', authMiddleware, ProjectMemberController.addMember)
router.delete('/projects/:id/members', authMiddleware, ProjectMemberController.removeMember)
router.put('/projects/:id/members/:memberId', authMiddleware, ProjectMemberController.changeMemberRole)

// task endpoint

router.post('/projects/:id/task', authMiddleware, TaskController.createTask)
router.get('/projects/:id/task', authMiddleware, TaskController.fetchProjectTasks)
router.get('/projects/:projectId/tasks/:taskId', TaskController.getTask)
router.put('/task/:id', authMiddleware, TaskController.updateTask)
router.delete('/task/:id', authMiddleware, TaskController.deleteTask)

// task comment endpoint

router.post('/task/:id/comment', CommentController.addComment)
router.get('/task/:id/comment', CommentController.fetchComment)

// notification endpoint

router.get('/notifications', NotificationController.getNotification)
router.patch('/notifications/read', NotificationController.readNotification)
router.patch('/notifications/readAll', NotificationController.readAllNotification)

// attachments endpoint

const upload = multer({ storage: multer.memoryStorage() })

router.post('/projects/:projectId/tasks/:taskId/attachments', authMiddleware, upload.single('file'), AttachmentController.uploadAttachment)
router.get('/projects/:projectId/tasks/:taskId/attachments', authMiddleware, AttachmentController.getAttachment)

// dashboard endpoint
router.get('/dashboard/projects-summary', authMiddleware, DashboardController.getProjectSummary)
router.get('/dashboard/tasks-summary', authMiddleware, DashboardController.getTaskSummary)


router.get('/auth/me', authorizeRoles('admin', 'owner')
    , authMiddleware, (req) => {
        console.log('hi')
    })


router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'))
})