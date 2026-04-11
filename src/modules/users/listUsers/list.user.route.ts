import { ListUserController } from "./list.user.controller";
import { Router, Request, Response } from "express";

export const listRouter = Router()
const controller = new ListUserController()

listRouter.get("/list", async (req: Request, res: Response) => {
    try {
        const users = await controller.List()
        res.status(200).json(users)
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
})