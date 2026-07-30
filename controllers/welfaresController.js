import welfareRepo from "../repos/welfaresRepo.js";
import { welfareService } from "../services/welfareService.js";


export async function createNewWelfare(req, res, next) {
    try {
        console.log("start hanlding create new welfare");
        req.body.soldierId = +req.params.soldierId;
        if (!req.body.startDate) req.body.startDate = new Date().toISOString();
        const welfareDocument = await welfareService.createNewWelfareRecord(req.body)
        console.log("sending the result back");
        res.status(201).send(welfareDocument);
    } catch (error) {
        next(error);
    }
}


export async function getWelfareBySoldierId(req, res, next) {
    try {
        const welfareDoc =  await welfareService.getBySoldierId(req.params.soldierId)
        res.send(welfareDoc)
    } catch (error) {
        next(error)
    }
}

export async function updateWelfare(req, res, next) {
    try {
        console.log("start handling update welfare")
        if (!req.body.decisionDate) req.body.decisionDate = new Date().toISOString();
        const welfareDoc = await welfareService.updateWelfare(+req.params.soldierId, req.body)
        res.send(welfareDoc)
    } catch (error) {
        next(error)
    }    
}