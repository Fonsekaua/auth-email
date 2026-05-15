import {Router} from "express";
import * as Controller from "../controller/index.ts.js";
import { Auth } from "../middlewares/auth.js";

const app = Router();

app.get("/ping", Controller.ping);
app.get("/users",Auth.private, Controller.users);
app.post("/register", Controller.register);
app.post("/login", Controller.login);
app.post("/contact", Controller.contact);

export default app;