import express from "express";
import cors from "cors";
import { userRoute } from "./modules/users/routes/user.route";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoute)

export default app;
