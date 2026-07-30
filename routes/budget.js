import express from "express";
import { createNewBudget, getTransactionsByBudgetId, findBudgets } from "../controllers/budgetController.js"; 

const router = express.Router()

router.post("/", (req, res, next) => createNewBudget(req, res, next))
router.get("/", (req, res, next) => findBudgets(req, res, next))
router.get("/:id/transactions", (req, res, next) => getTransactionsByBudgetId(req, res, next))
router.post("/:id/spend", (req, res, next) => res.send('did not implemented'))


export default router