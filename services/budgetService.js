import z from "zod";
import budgetsRepo from "../repos/budgetsRepo.js";
import transactionsRepo from "../repos/transactionsRepo.js";

const newTransaction = z.object({
    amount: z.number().min(0),
    reason: z.string()
})


const newBudget = z.object({
    unit: z.string(),
    benefitType: z.enum(["giftCard", "diningHall"]),
    month: z.string(),
    allocatedAmount: z.number().int(),
});

const budgetService = {
    create: async (body) => {
        // valid data
        console.log("validation data");
        const result = newBudget.safeParse(body);
        if (!result.success) {
            const err = new Error(result.error.message);
            err.status = 400;
            throw err;
        }
        console.log("data is valid");
        // is already exist
        console.log("checking if budget already exist");
        const { unit, benefitType, month } = body;
        const result1 = await budgetsRepo.get({ unit, benefitType, month });
        const isExist = result1.data[0];
        if (isExist) {
            console.log("existing: ", isExist);
            const err = new Error(
                "budget already exist for this unit+month+benefitType",
            );
            err.status = 409;
            throw err;
        }
        // create this budget
        console.log("start creating budget");
        const { data, error } = await budgetsRepo.create(body);
        if (error) {
            throw error;
        }
        console.log("budget created");
        const createdBudget = data[0];
        return createdBudget;
    },
    get: async (query) => {
        const {unit, month, benefitType} = query;
        const filter = {}
        if (unit) filter.unit = unit;
        if (month) filter.month = month;
        if (benefitType) filter.benefitType = benefitType;
        const {data, error} = await budgetsRepo.get(filter)
        if (error) throw error
        const budgets = data
        for (const b of budgets) {
            const spends = await transactionsService.getByBudgetId(b.id)
            const totalSpends = spends.reduce((acc, current) => acc + current.amount, 0)
            b.spentAmount = totalSpends
            b.remainingAmount = b.allocatedAmount - b.spentAmount
        }
        return budgets
    }
};


var transactionsService = {
    getByBudgetId: async (budgetId) => {
        let err;
        budgetId = Number(budgetId);
        if (Number.isNaN(budgetId)) {
            err = new Error("budgetId must be a number");
            err.status = 400;
            throw err;
        }
        const result = await budgetsRepo.getById(budgetId)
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
    
    create: async (budgetId, body) => {
        let err;
        // validation of data recieved
        if (!body.reason) body.reason = ""
        const result = newTransaction.safeParse(body)
        if (!result.success) {
            const err = new Error(result.error.message)
            err.status = 400
            throw err
        }
        // finding the budget of this transaction
        const {data, error} = await budgetsRepo.getById(budgetId)
        if (error) throw error
        const budget = data[0]
        if (!budget) {
            console.log("budget: ", budget)
            err = new Error(`budget ${budgetId} not found`)
            err.status = 404
            throw err
        }
        // finding the remaining amount that can be spent
        const allBudgetData = await budgetService.get(budget)
        const budgetData = allBudgetData[0]
        console.log(budgetData)
        const {remainingAmount} = budgetData
        const {amount, reason} = body
        if (amount > remainingAmount) {
            err = new Error(JSON.stringify({error: `amount is more then remainingAmount`, remainingAmount}))
            err.status = 422
            throw err
        }
        // creating transaction
        const result1 = await transactionsRepo.create({budgetId, amount, reason})
        console.log(result1)
        if (result1.error) throw result1.error
        console.log("final: ", result1.data)
        return result1.data[0]



        
        
    }
};

export { transactionsService, budgetService };
