import express from "express";

const router = express.Router()

router.post("/", (req, res, next) => res.send('did not implemented'))
router.get("/", (req, res, next) => res.send('did not implemented'))
router.get("/:id/transactions", (req, res, next) => res.send('did not implemented'))
router.post("/:id/spend", (req, res, next) => res.send('did not implemented'))


export default router