import { UserService } from "../services/user.service";
import { AppError } from "../../utils/appError";
import { ICreateUser } from "../interfaces/user.interfaces";

export class UserController {

    private service: UserService;

    constructor() {
        this.service = new UserService();
    }

    async CreateUser(data: ICreateUser) {
        try {
            return await this.service.Create(data);
        } catch (error: any) {

            if (error instanceof AppError) {
                throw error;
            }
            console.log(error)
            throw new AppError(500, "Erro interno ao criar usuário");

        }
    }
}