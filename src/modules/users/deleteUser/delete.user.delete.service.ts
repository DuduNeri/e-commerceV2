import User from "../user.model";
import { AppError } from "../../utils/appError";

export class DeleteUserService {
    async DellUser(id: string): Promise<string> {
        const user = await User.findByPk(id);
        if (!user) {
            throw new AppError(404, "Usuário não encontrado para exclusão");
        }

        await user.destroy();
        return "Usuário deletado com sucesso";
    }
}