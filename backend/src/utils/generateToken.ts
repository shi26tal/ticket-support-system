import jwt  from "jsonwebtoken"
import { Role } from "../../generated/prisma/enums.js"
import { randomUUID } from "crypto"

export type JWTPayload ={
    userId: number,
    username:string
    role: Role
    jti: string
    exp?: number
}

export const generateToken = ({userId,username,role}: Omit<JWTPayload, "jti">)=> {

    const secretKey = process.env.JWT_SECRET;
    if(!secretKey){
        throw new Error("No secret key found")
    }

    const payload = {
        userId,
        username,
        role,
        jti: randomUUID()
    }

    const token = jwt.sign(payload,secretKey,{expiresIn: "15m"})

    return token
}