import express from "express";

const router = express.Router()

router.post("/:soldierId/benefits", (req, res, next) => res.send('did not implemented'))
router.patch('/:soldierId/benefits', (req, res, next) => res.send('did not implemented'))
router.get('/:soldierId/benefits', (req, res, next) => res.send('did not implemented'))


export default router
