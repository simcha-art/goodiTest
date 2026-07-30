import z from "zod";
import budgetsRepo from "../repos/budgetsRepo.js";

const newBudget = z.object({
    unit: z.string(),
    benefitType: z.enum(["giftCard", "diningHall"]),
    month: z.string(),
    allocatedAmount: z.number().int(),
});

export const budgetService = {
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
};
