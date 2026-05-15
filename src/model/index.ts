import type { Prisma } from "../generated/prisma/client.js";
import { prisma } from "../lib/prisma.js"


const list = async () => {
    return await prisma.user.findMany();
}

const create = async (data: Prisma.UserCreateInput) => {
    if(!data) throw new Error("Data is required to create a user.");
    const { email, name, password } = data;
    if(!email || !name || !password) {
        throw new Error("Email, name and password are required to create a user.");
    }
    return await prisma.user.create({
        data: {
            email,
            name,
            password
        }
    })
    
}

const read = async (email: string, password: string) => {
    if(!email || !password) {
        throw new Error("Email and password are required to verify a user.");
    }
    return await prisma.user.findUnique({
        where: {
            email,
            password
        },
        select: {
            id: true,
            email: true,
            name: true
        }
    });
}

export {
    list,
    create,
    read
}