import { DeleteUserService } from "./delete.user.delete.service";
import { AppError } from "../../utils/appError";

export class DeleteUserController {

    private service: DeleteUserService;

    constructor() {
        this.service = new DeleteUserService();
    }

    async deleteUser(id: string): Promise<string> {
        try {
            return this.service.DellUser(id);
        } catch (error: any) {

            if (error instanceof AppError) {
                throw error;
            }
            console.log(error)
            throw new AppError(500, "Erro interno no servidor");
        }
    }
}