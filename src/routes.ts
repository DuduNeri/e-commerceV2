import express from "express";
import cors from "cors";
import { createUserRoute } from "./modules/users/createUser/create.user.route";
import { listRouter } from "./modules/users/listUsers/list.user.route";
import { deletUserRouter } from "./modules/users/deleteUser/user.route";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", createUserRoute)
app.use("/api/users", listRouter)
app.use("/api/users", deletUserRouter)

export default app;
