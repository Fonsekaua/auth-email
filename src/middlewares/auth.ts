
//TODO BASIC AUTHENTICATION MIDDLEWARE
import type { NextFunction, Request, Response } from "express";
import JWT from "jsonwebtoken";
import dotend from "dotenv";

dotend.config();

// import { read } from "../model/index.js";

// export const Auth = {
//     private: async (req:Request,res:Response,next:NextFunction) => {
//         //Fazer verificação de autenticação aqui, por exemplo, verificando um token JWT no header Authorization
//         const auth = req.headers.authorization;
//         let success: boolean = false;
//         if(!auth) {
//             res.status(401).json({error: "Token de autenticação é necessário" });
//              console.log(auth);
//             return;
//         }
//         let hash: string = auth.substring(6);
//         let decoded = Buffer.from(hash, "base64").toString();
//         let [email, password]:string[] = decoded.split(":");
//         console.log(decoded);
//         if(!email || !password) return;

//         try{
//             const userAuth = await read(email, password);
//             if(!userAuth) {
//                 res.status(401).json({error: "Token de autenticação inválido" });
//                 return;
//             }
//             success = true;
//         } catch (error) {
//             res.status(500).json({error: "Erro interno do servidor" });
//             return;
        
//         }



//         if(success) {
//             next();
//         } else{
//             res.status(403).json({ error: "Acesso não autorizado" });
//         }
//     }
// }

//TODO JSON WEB TOKEN (JWT) AUTHENTICATION MIDDLEWARE
export const Auth = { 
    private: async (req:Request,res:Response,next:NextFunction) => {
        let success: boolean = false;
        const auth = req.headers.authorization;
        if(auth) {
            const [authType, token] = auth.split(" ");
            // console.log(authType, token);
            if(authType === "Bearer" && token) {
                try{
                const decoded = JWT.verify(token, process.env.JWT_SECRET_KEY as string)
                console.log("DECODED",decoded);
                success = true;
                }catch (err) {
                    
                }

            }
        }


        if(success) {
            next();
        } else{
            res.status(403).json({ error: "Acesso não autorizado" });
        }
    }
}