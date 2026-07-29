import express from "express";
import {
    createNewWelfare,
    getWelfareBySoldierId,
} from "../controllers/welfaresController.js";
const router = express.Router();

router.post("/:soldierId/benefits", (req, res, next) =>
    createNewWelfare(req, res, next),
);

router.get("/:soldierId/benefits", (req, res, next) =>
    getWelfareBySoldierId(req, res, next),
);
router.patch("/:soldierId/benefits", (req, res, next) =>
    res.send("did not implemented"),
);

export default router;
