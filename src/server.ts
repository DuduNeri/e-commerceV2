import { sequelize } from "./config";
import app from "./routes";

// IMPORTAR MODELS
import "./modules/users/models/user.model";

const PORT = process.env.PORT || 3000;

async function start() {

    await sequelize.authenticate();
    console.log("Database connected");

    await sequelize.sync(); // garante que a tabela existe

    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}`);
    });

}

start();