import transactionsRepo from "../repos/transactionsRepo.js";

const transactionsService = {
    getByBudgetId: async (budgetId) => {
        budgetId = Number(budgetId);
        if (Number.isNaN(budgetId)) {
            const err = new Error("budgetId must be a number");
            err.status = 400;
            throw err;
        }
        const { data, error } = await transactionsRepo.getByBudgetId(budgetId);
        if (error) {
            throw error;
        }
        return data;
    },
};

export { transactionsService };
