import welfareRepo from "../repos/welfaresRepo.js";
import { welfareService } from "../services/welfareService.js";


export async function createNewWelfare(req, res, next) {
    try {
        console.log("start hanlding create new welfare");
        console.log("checking if exist");
        const soldierId = +req.params.soldierId;
        const isExist = await welfareRepo.getBySoldierId(soldierId);
        if (isExist) {
            return res.status(409).send({
                error: "welfare record already exist for this soldier, use fatch instead",
            });
        }
        req.body.soldierId = soldierId;
        if (!req.body.startDate) req.body.startDate = new Date();
        const welfareDocument = await welfareService.createNewWelfareRecord(req.body)
        console.log("sending the result back");
        res.status(201).send(welfareDocument);
    } catch (error) {
        next(error);
    }
}


export async function getWelfareBySoldierId(req, res, next) {
    try {
        const soldierId = +req.params.soldierId
        const welfareDoc = await welfareRepo.getBySoldierId(soldierId)
        res.send(welfareDoc)
    } catch (error) {
        next(error)
    }
}