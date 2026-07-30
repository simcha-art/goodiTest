import { transactions } from "../db/supabase.js";

const repo = {
    create: async (transaction) => {
        const {data, error} = transactions.insert(transaction).select()
        return {data, error}
    },
    getByBudgetId: async(budgetId) => {
        const {data, error} = await transactions.select().eq("budgetId", budgetId)
        return {data, error}
    }
}

export default repo