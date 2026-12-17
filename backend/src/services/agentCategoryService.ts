import { agentCategoryRepository } from "../repository/agentCategoryRepository.js";
import { categoryRepository } from "../repository/categoryRepository.js";
import { userRepository } from "../repository/userRepository.js";


export const assignCategoriesToAgent = async (
  agentId: number,
  categoryIds: number[],
) => {
  // 1. Check whether the agent exists and is active.
  const agent = await userRepository.findById(agentId);

  if (!agent || agent.role !== "AGENT" || !agent.isActive) {
    throw new Error("Agent not found or inactive");
  }

  // 2. Check whether all selected categories exist and are active.
  const categories = await Promise.all(
    categoryIds.map((id) => categoryRepository.findById(id)),
  );

  if (categories.some((category) => !category || !category.isActive)) {
    throw new Error("One or more categories not found or inactive");
  }

  // 3. Save agent-category associations.
  return agentCategoryRepository.assignCategories(agentId, categoryIds);
};

export const getAgentCategories = async (agentId: number) => {
  const agent = await userRepository.findById(agentId);

  if (!agent || agent.role !== "AGENT") {
    throw new Error("Agent not found");
  }

  return agentCategoryRepository.findByAgentId(agentId);
};