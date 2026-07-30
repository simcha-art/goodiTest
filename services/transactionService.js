import transactionsRepo from "../repos/transactionsRepo.js";
import budgetRepo from "../repos/budgetsRepo.js"

const transactionsService = {
    getByBudgetId: async (budgetId) => {
        let err;
        budgetId = Number(budgetId);
        if (Number.isNaN(budgetId)) {
            err = new Error("budgetId must be a number");
            err.status = 400;
            throw err;
        }
        const result = await budgetRepo.getById(budgetId)
        if (result.error) throw result.error
        if (result.data.length === 0) {
            err = new Error(`Budget ${budgetId} not found`)
            err.status = 404
            throw err
        }
        const { data, error } = await transactionsRepo.getByBudgetId(budgetId);
        if (error) {
            throw error;
        }
        return data;
    },
};

export { transactionsService };
