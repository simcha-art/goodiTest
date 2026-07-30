import express from "express";
import { createNewBudget } from "../controllers/budgetController.js"; 

const router = express.Router()

router.post("/", (req, res, next) => createNewBudget(req, res, next))
router.get("/", (req, res, next) => res.send('did not implemented'))
router.get("/:id/transactions", (req, res, next) => res.send('did not implemented'))
router.post("/:id/spend", (req, res, next) => res.send('did not implemented'))


export default router