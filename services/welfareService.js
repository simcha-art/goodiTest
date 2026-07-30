import z, { safeParse } from "zod";
import welfareRepo from "../repos/welfaresRepo.js";

const newWelfare = z.object({
    soldierId: z.number().int(),
    unit: z.string(),
    benefitType: z.enum(["giftCard", "diningHall"]),
    details: z.object(),
    decisionReason: z.string(),
    budgetApproved: z.boolean(),
    startDate: z.string(),
});

const detailsGiftCard = z.object({
    cardProvider: z.string(),
    monthlyValue: z.number().min(0),
    validMerchants: z.array(z.string()),
});

const detailsDiningHall = z.object({
    baseId: z.number(),
    kosherLevel: z.string(),
    mealTimes: z.array(z.string()),
});

export const welfareService = {
    createNewWelfareRecord: async (body) => {
        // validations that accept valid data
        console.log("start validation");
        const result = newWelfare.safeParse(body);
        if (!result.success) {
            const err = new Error(result.error.message);
            err.status = 400;
            throw err;
        }
        if (body.benefitType === "giftCard") {
            const result1 = detailsGiftCard.safeParse(body.details);
            if (!result1.success) {
                const err = new Error(result.error.message);
                err.status = 400;
                throw err;
            }
        } else if (body.benefitType === "diningHall") {
            const result1 = detailsDiningHall.safeParse(body.details);
            if (!result1.success) {
                const err = new Error(result.error.message);
                err.status = 400;
                throw err;
            }
        }
        console.log("validation complete, strat building the welfare");
        // now the data is valid, now we're going to create a new doucment of welfare
        const {
            soldierId,
            unit,
            benefitType,
            details,
            decisionReason,
            budgetApproved,
            startDate,
        } = body;
        const welfare = {
            soldierId,
            unit,
            currentBenefitType: benefitType,
            history: [
                {
                    startDate,
                    endDate: null,
                    decisionReason,
                    budgetApproved,
                    benefitType,
                    details,
                },
            ],
        };
        console.log("adding the welfare to the db");
        const welfareId = await welfareRepo.create(welfare);
        return { _id: welfareId, ...welfare };
    },

    getBySoldierId: (soldierId) => {
        soldierId = Number(soldierId)
        if (Number.isNaN(soldierId)) {
            const err = new Error("soldierId must be a number")
            err.status = 422
            throw err
        }
        return welfareRepo.getBySoldierId(soldierId);
    },
};
