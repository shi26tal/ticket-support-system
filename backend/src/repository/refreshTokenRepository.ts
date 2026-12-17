import { prisma } from "../config/db.js";

export const refreshTokenRepository = {
  findByTokenHash: (tokenHash: string) => {
    return prisma.refreshToken.findUnique({
      where: { tokenHash },
      include: {
        user: true,
      },
    });
  },
  // userId tells us who owns the token. familyId tells us which login session the token belongs to.
  create: (data: {
    tokenHash: string;
    familyId: string;
    userId: number;
    expiresAt: Date;
  }) => {
    return prisma.refreshToken.create({
      data,
    });
  },
  revokeByTokenHash: (tokenHash: string) => {
    return prisma.refreshToken.updateMany({
      where: { tokenHash, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  },
  revokeByFamilyId: (familyId: string) => {
    return prisma.refreshToken.updateMany({
      where: {
        familyId,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    });
  },
  rotate: async (
    oldTokenHash: string,
    newToken: {
      tokenHash: string;
      familyId: string;
      userId: number;
      expiresAt: Date;
    },
  ) => {
    return prisma.$transaction(async (tx) => {
      const revoked = await tx.refreshToken.updateMany({
        where: {
          tokenHash: oldTokenHash,
          revokedAt: null,
        },
        data: {
          revokedAt: new Date(),
        },
      });

      if (revoked.count !== 1) {
        throw new Error("Refresh token already used");
      }

      return tx.refreshToken.create({
        data: newToken,
      });
    });
  },
};

// revoke old refresh token and create new refresh token
