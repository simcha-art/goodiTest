import z, { safeParse } from "zod";
import welfareRepo from "../repos/welfaresRepo.js";
import { calculateDaysFromJunFirst, isFirstDayInMonth, isPrimaryNumber } from "../helper.js";

const newWelfare = z.object({
    soldierId: z.number().int(),
    unit: z.string(),
    benefitType: z.enum(["giftCard", "diningHall"]),
    details: z.object(),
    decisionReason: z.string(),
    budgetApproved: z.boolean(),
    startDate: z.string(),
});

const changeWelfare = z.object({
    benefitType: z.enum(["giftCard", "diningHall"]),
    details: z.object(),
    decisionReason: z.string(),
    budgetApproved: z.boolean(),
    decisionDate: z.string(),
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
        // check if already exist
        console.log("checking if exist");
        const soldierId = body.soldierId;
        if (Number.isNaN(soldierId)) {
            const err = new Error("soldier id must be a number")
            err.status = 422
            throw err
        }
        const isExist = await welfareRepo.getBySoldierId(soldierId);
        if (isExist) {
            const err = new Error("welfare record already exist for this soldier, use fatch instead")
            err.status = 409;
            throw err
            };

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

    getBySoldierId: async (soldierId) => {
        soldierId = Number(soldierId);
        if (Number.isNaN(soldierId)) {
            const err = new Error("soldierId must be a number");
            err.status = 422;
            throw err;
        }
        const welfareDoc = await welfareRepo.getBySoldierId(soldierId);
        if (!welfareDoc) {
            const err = new Error(`welfare for soldierId ${soldierId} not found`)
            err.status = 404
            throw err
        }
        return welfareDoc
    },

    updateWelfare: async (soldierId ,body) => {
        const currentWelfareDoc = await welfareService.getBySoldierId(soldierId) 
        // validations that accept valid data
        console.log("start validation");
        const result = changeWelfare.safeParse(body);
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
        console.log("validation complete");
        // now the data is valid, now we're going to update the doucment
        const {benefitType, details, decisionReason, budgetApproved, decisionDate} = body;
        // check if date is the first of the month and days from january 1 are a primary number, if so => will not update, and return the current welfare Doc
        console.log("check if isFirst and isPrimary days")
        const isFirst = isFirstDayInMonth(decisionDate)
        const daysFromJan1 = calculateDaysFromJunFirst(decisionDate)
        const isPrimary = isPrimaryNumber(daysFromJan1)
        console.log({isFirst, isPrimary, daysFromJan1})
        if (isPrimary && isFirst) {
            console.log("it is primary days and isFisrt, skip update")
            const response = {...currentWelfareDoc, reverted: true, reason: 'The Minister of Finance got up on his left foot. '}
            return response
        }

        console.log("building the welfare to update")
        currentWelfareDoc.currentBenefitType = benefitType;
        currentWelfareDoc.history.at(-1).endDate = decisionDate;
        const newWelfare = {
                    startDate: decisionDate,
                    endDate: null,
                    decisionReason,
                    budgetApproved,
                    benefitType,
                    details,
        };
        currentWelfareDoc.history.push(newWelfare);
        console.log("start updating")
        const success = await welfareRepo.update(soldierId, currentWelfareDoc)
        if (!success) {
            const err = new Error(`Error, could not updating welfare for soldier ${soldierId}`)
            err.status = 500
            throw err
        }
        return currentWelfareDoc
    },
};
