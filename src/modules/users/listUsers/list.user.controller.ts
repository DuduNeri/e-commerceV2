import { ListUserService } from "./list.users.service";
import { AppError } from "../../utils/appError";
import { IUserResponse } from "./user.interface";

export class ListUserController {
    private service: ListUserService;

    constructor() {
        this.service = new ListUserService();
    }

    async List(): Promise<IUserResponse[]> {
        try {
            return await this.service.getAllUsers()
        } catch (error: any) {
            if (error instanceof AppError) {
                throw error;
            }
            console.log(error)
            throw new AppError(500, "Erro interno ao criar usuário");
        }
    }
}