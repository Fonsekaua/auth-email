import express from "express";
import app from "./routes/index.js";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();

const PORT = process.env.PORT || 3000;
const server = express();
server.use(express.json()); // 🔥 ESSENCIAL
server.use(express.urlencoded({ extended: true }));
server.use(cookieParser());
server.use(app);

 

server.listen(PORT,() => {
    console.log(`Server is running on http://localhost:${PORT}`);
})