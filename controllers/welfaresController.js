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
// const newWelfareDiningHall = z.object({
//     soldierId: z.number().int(),
//     unit: z.string(),
//     benefitType: z.enum(["giftCard", "diningHall"]),
//     details: z.object({
//         baseId: z.number(),
//         kosherLevel: z.string(),
//         mealTimes: z.array(z.string()),
//     }),
//     decisionReason: z.string(),
//     budgetApproved: z.boolean(),
//     startDate: z.string(),
// });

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

export async function createNewWelfare(req, res, next) {
    try {
        console.log("start hanlding create new welfare");
        console.log("checking if exist");
        const acceptedSoldierId = +req.params.soldierId;
        const isExist = await welfareRepo.getBySoldierId(acceptedSoldierId);
        if (isExist) {
            return res.status(409).send({
                error: "welfare record already exist for this soldier, use fatch instead",
            });
        }
        req.body.soldierId = acceptedSoldierId;
        if (!req.body.startDate) req.body.startDate = new Date();
        // validations that accept valid data
        console.log("start validation");
        const result = newWelfare.safeParse(req.body);
        if (!result.success) {
            const err = new Error(result.error.message);
            err.status = 400;
            throw err;
        }
        if (req.body.benefitType === "giftCard") {
            const result1 = detailsGiftCard.safeParse(req.body.details);
            if (!result1.success) {
                const err = new Error(result.error.message);
                err.status = 400;
                throw err;
            }
        } else if (req.body.benefitType === "diningHall") {
            const result1 = detailsDiningHall.safeParse(req.body.details);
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
        } = req.body;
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
        console.log("getting the whole document from the db");
        const welfareDocument = await welfareRepo.getBySoldierId(soldierId);
        console.log("sending the result back");
        res.status(201).send(welfareDocument);
    } catch (error) {
        next(error);
    }
}
