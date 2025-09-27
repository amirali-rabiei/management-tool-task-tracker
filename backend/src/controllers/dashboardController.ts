import { DashboardService } from './../services/DashboardService';
import { Request, Response } from 'express';
import { decode, JwtPayload } from 'jsonwebtoken';

const dashboardService = DashboardService.getInstance()

export class DashboardController {
    static async getProjectSummary(req: Request, res: Response) {
        const userId = (decode(req.cookies.refreshToken) as JwtPayload)?.id
        const result = await dashboardService.getProjectSummary(userId)
        return res.status(200).json(result)
    }

    static async getTaskSummary(req: Request, res: Response) {
        const userId = (decode(req.cookies.refreshToken) as JwtPayload)?.id
        const result = await dashboardService.getTaskSummary()
        return res.status(200).json(result)
    }
}