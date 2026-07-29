import { getDB, DBconnect } from "../db/mongodb.js";
await DBconnect()
const db = getDB()

const welfares = db.collection("welfares")

const repo = {
    create: async (welfare) => {
        const result = await welfares.insertOne(welfare)
        return result.insertedId
    },
    getBySoldierId: async (soldierId) => {
        const result = await welfares.findOne({soldierId})
        return result
    },
    update: async (soldierId, welfare) => {
        const result = await welfares.updateOne({soldierId}, {$set: welfare})
        return result
    }
}

// console.log(await repo.create({name: "simcha", soldierId: 8}))
console.log(await repo.update(8, {name: "moshe", welfare: "error"}))
console.log(await repo.getBySoldierId(8))