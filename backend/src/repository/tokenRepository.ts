import { prisma } from "../config/db.js";

export const tokenRepository = {
  addToDenylist: (jti: string, expiresAt: Date) => {
    return prisma.tokenDenyList.create({
      data: {
        jti,
        expiresAt,
      },
    });
  },

  isTokenRevoked: (jti: string) => {
    return prisma.tokenDenyList.findUnique({
      where: { jti },
    });
  },
  revokeSession: async (jti:string,expiresAt: Date, refreshTokenHash: string) => {
    return prisma.$transaction(async (tx) => {
        await tx.tokenDenyList.create({
            data: {jti,expiresAt}
        })

        await tx.refreshToken.updateMany({
            where: {
                tokenHash: refreshTokenHash,
                revokedAt: null
            },
            data: {
                revokedAt: new Date()
            }
        })
    })
  }
};