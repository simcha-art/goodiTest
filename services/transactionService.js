// import transactionsRepo from "../repos/transactionsRepo.js";
// import budgetRepo from "../repos/budgetsRepo.js"
// import z from "zod";

// const newTransaction = z.object({
//     amount: z.number().min(0),
//     reason: z.string()
// })

// const transactionsService = {
//     getByBudgetId: async (budgetId) => {
//         let err;
//         budgetId = Number(budgetId);
//         if (Number.isNaN(budgetId)) {
//             err = new Error("budgetId must be a number");
//             err.status = 400;
//             throw err;
//         }
//         const result = await budgetRepo.getById(budgetId)
//         if (result.error) throw result.error
//         if (result.data.length === 0) {
//             err = new Error(`Budget ${budgetId} not found`)
//             err.status = 404
//             throw err
//         }
//         const { data, error } = await transactionsRepo.getByBudgetId(budgetId);
//         if (error) {
//             throw error;
//         }
//         return data;
//     },
    
//     create: async (body) => {
//         const result = newTransaction.safeParse(body)
//         if (!result.success) {
//             const err = new Error(result.error.message)
//             err.status = 400
//             throw err
//         }

//     }
// };

// export { transactionsService, budgetService };
