import { budgets } from "../db/supabase.js";


const repo = {
    create: async (budget) => {
        const {data, error} = await budgets.insert(budget).select()
        return {data, error}
    }, 
    get: async () => {
        const {data, error} = await budgets.select()
        return {data, error}
    },
    getById: async (budgetId) => {
        const {data, error} = await budgets.select().eq("id", budgetId)
    }
}

export default repo