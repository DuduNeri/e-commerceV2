import { DeleteUserController } from "./delete.user.controller";
import { Router, Request, Response } from "express";

export const deletUserRouter = Router()

const controller = new DeleteUserController()
deletUserRouter.delete(
    "/:id",
    async (req: Request<Params>, res: Response) => {
        try {
            const { id } = req.params;

            const dellUser = await controller.deleteUser(id);

            res.status(200).json(dellUser);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    }
);