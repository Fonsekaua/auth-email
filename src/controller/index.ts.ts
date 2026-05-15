import type { RequestHandler } from "express";
import * as Model from "../model/index.js";
import nodemailer from "nodemailer";
import JWT from "jsonwebtoken";
import dotend from "dotenv";

dotend.config();

const ping: RequestHandler = (req,res) => {
    res.status(200).json({pong:true});
}

const contact: RequestHandler = async (req,res) => { 
     // Configurar do transporter de email
      const transport = nodemailer.createTransport({
        host: process.env.MAIL_HOST,
        port: Number(process.env.MAIL_PORT),
        auth: {
          user: process.env.MAIL_USER,
          pass: process.env.MAIL_PASS,
        },
      });

      // Configurar a mensagem enviada
      const message = {
        from: "Eu <alchemistflame885@gmail.com>",
        to: "fonsecakauasilva3@gmail.com",
        subject: "Assunto Legal",
        html: "<h1>Olá, este é um email de teste enviado usando Nodemailer!</h1>",
        text: "Olá, este é um email de teste enviado usando Nodemailer!"
      }

      //Enviar a mensagem
      const info = await transport.sendMail(message);
      console.log("INFO", info);
      res.status(200).json({ status: true });
}


























































const users: RequestHandler = async (req,res) => {
    try {
        const users = await Model.list();
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
    }
};

const register: RequestHandler = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      error: "Name, email and password are required to register.",
    });
  }

  try {
    const user = await Model.create({ name, email, password });

    // const { password: _, ...safeUser } = user;

    const token = JWT.sign(
          { id: user.id, email: user.email },
          process.env.JWT_SECRET_KEY as string,
          { expiresIn: "1h" }
        )
        res.cookie("token", token, {
          httpOnly: true,
          secure: false,
          sameSite: "strict"
        });   
    return res.status(201).json({ status: true, id: user.id, token });
  } catch (err: any) {
    return res.status(500).json({
      error: err.message || "Internal server error",
    });
  }
};

const login:RequestHandler = async (req,res) => {
    const { email, password } = req.body as { email: string, password: string }; 
    if(!email || !password) throw new Error("Email and password are required to get a user.");

    try{
        const user = await Model.read(email, password);
        if(!user) {
            throw new Error("Invalid email or password.");
        }

        const token = JWT.sign(
          { id: user.id, email: user.email },
          process.env.JWT_SECRET_KEY as string,
          { expiresIn: "1h" }
        )
        res.cookie("token", token, {
          httpOnly: true,
          secure: false,
          sameSite: "strict"
        });
        return res.status(200).json({ status: true, token });
    } catch (err) {
        return res.status(400).json({ status:false, error: err });

    }


}


export {
    ping,
    register,
    login,
    users,
    contact
       }