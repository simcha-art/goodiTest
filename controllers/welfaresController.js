import welfareRepo from "../repos/welfaresRepo.js";
import { welfareService } from "../services/welfareService.js";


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
        console.log("sending the result back");
        const welfareDocument = await welfareService.createNewWelfareRecord(req.body)
        res.status(201).send(welfareDocument);
    } catch (error) {
        next(error);
    }
}
