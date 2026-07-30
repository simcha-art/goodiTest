import {
    budgetService,
    transactionsService,
} from "../services/budgetService.js";

async function createNewBudget(req, res, next) {
    try {
        const newBudget = await budgetService.create(req.body);
        console.log("sending response");
        res.send(newBudget);
    } catch (error) {
        next(error);
    }
}

async function findBudgets(req, res, next) {
    try {
        const budgets = await budgetService.get(req.query);
        res.send(JSON.stringify(budgets, null, 2));
    } catch (error) {
        next(error);
    }
}

async function createNewTransaction(req, res, next) {
    try {
        const newTrans = await transactionsService.create(
            +req.params.id,
            req.body,
        );
        res.send(JSON.stringify(newTrans, null, 2));
    } catch (error) {
        next(error);
    }
}

async function getTransactionsByBudgetId(req, res, next) {
    try {
        const transactions = await transactionsService.getByBudgetId(
            req.params.id,
        );
        res.send(JSON.stringify(transactions, null, 2));
    } catch (error) {
        next(error);
    }
}

export {
    createNewBudget,
    getTransactionsByBudgetId,
    findBudgets,
    createNewTransaction,
};
