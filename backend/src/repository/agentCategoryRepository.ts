import { prisma } from "../config/db.js";

export const agentCategoryRepository = {
  // Assign categories to an agent
  assignCategories: (agentId: number, categoryIds: number[]) => {
    return prisma.agentCategory.createMany({
      data: categoryIds.map((categoryId) => ({
        agentId,
        categoryId,
      })),
      skipDuplicates: true,
    });
  },

  // Get categories associated with an agent
  findByAgentId: (agentId: number) => {
    return prisma.agentCategory.findMany({
      where: { agentId },
      include: {
        category: {
          select: {
            id: true,
            name: true,
            isActive: true,
          },
        },
      },
    });
  },
};