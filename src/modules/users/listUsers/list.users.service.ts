import { AppError } from "../../utils/appError";
import User from "../user.model";
import { IUserResponse } from "./user.interface";

export class ListUserService {
    async getAllUsers(): Promise<IUserResponse[]> {
        const users = await User.findAll({
            attributes: { exclude: [`password`] }
        })

        console.log(users)
        if(users.length === 0){
           new AppError(400, "Nenhum usuário encontrado")
        }

        if(!users){
            new AppError(400, "Erro ao buscar usuários")
        }

        return users.map((user) => user.toJSON() as IUserResponse);
    }
}