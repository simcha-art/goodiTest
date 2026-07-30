import { budgetService } from "../services/budgetService.js";

async function createNewBudget(req, res, next) {
    try {
        const newBudget = await budgetService.create(req.body)
        console.log("sending response")
        res.send(newBudget)
    } catch (error) {
        next(error)
    }
}


export {createNewBudget}