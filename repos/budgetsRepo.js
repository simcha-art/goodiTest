import { budgets } from "../db/supabase.js";


const repo = {
    create: async (budget) => {
        const {data, error} = await budgets.insert(budget).select()
        return {data, error}
    }, 
    get: async (filter) => {
        const {data, error} = await budgets.select().match(filter)
        return {data, error}
    },
    getById: async (budgetId) => {
        const {data, error} = await budgets.select().eq("id", budgetId)
        return {data, error}
    }
}

export default repo


