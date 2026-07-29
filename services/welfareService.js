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
