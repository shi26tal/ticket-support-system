import { Request, Response } from "express";
import { assignCategoriesToAgent, getAgentCategories } from "../services/agentCategoryService.js";



export const assignAgentCategoriesController = async (req : Request,res:Response) => {
    try {
        const agentId = Number(req.params.id)
        const {categoryIds} = req.body;

        const result = await assignCategoriesToAgent(agentId,categoryIds)

        res.status(201).json({
            message: "Categories assigned successfuly",
            result
        })
    } catch (error) {
        res.status(400).json({
            message: error instanceof Error ? error.message : "Something went wrong"
        })
    }
}


export const getAgentCategoriesController = async (
  req: Request,
  res: Response,
) => {
  try {
    const agentId = Number(req.params.id);

    const categories = await getAgentCategories(agentId);

    res.status(200).json({ categories });
  } catch (error) {
    res.status(400).json({
      message: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};