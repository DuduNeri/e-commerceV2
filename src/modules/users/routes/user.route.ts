import { UserController } from "../controllers/user.controller";
import { Router, Request, Response } from "express";

export const userRoute = Router()

const controller = new UserController()

userRoute.post("/create", async (req: Request, res: Response) => {
    try {
        const data = req.body
        const newUser = await controller.CreateUser(data)
        res.status(200).json(newUser)
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
})