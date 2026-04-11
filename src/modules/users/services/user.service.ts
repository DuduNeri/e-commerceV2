import User from "../models/user.model";
import { ICreateUser } from "../interfaces/user.interfaces";
import bcrypt from "bcrypt";
import { AppError } from "../../utils/appError";

export class UserService {

    async Create(data: ICreateUser) {

        const { name, email, password } = data;

        if (!name || !email || !password) {
            throw new AppError(400, "Todos os campos são obrigatórios");
        }

        const existing = await User.findOne({
            where: { email }
        });

        if (existing) {
            throw new AppError(409, "Esse email já está em uso");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name: data.name,
            email: data.email,
            password: hashedPassword
        });
        const { password: __, ...safeUser } = newUser.get({ plain: true });
        return {
            user: safeUser,
        };
    }
}