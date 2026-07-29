# GOODI PROJECT

המערכת צריכה לנהל את הטבות המזון של החיילים. לנהל את ההטבה של כל חייל, את התקציב הכולל ליחידה, ואת הסכומים שנוצלו.

## Entities

### WELFARE RECORD

databasetype: mongodb
<br>
reason: the document contains lists and objects, which more fits mongodb.

---

| feild              | type                                  | goal                                                                                           |
| ------------------ | ------------------------------------- | ---------------------------------------------------------------------------------------------- |
| id                 | objectId                                  | identifier of the document                                                                     |
| soldierId          | int                                   | the soldier who has the welfare                                                                |
| unit               | string                                | the unit of the soldier                                                                        |
| currentBenefitType | string ("giftCard", "dininigHall", ?) | the welfare the soldier has                                                                    |
| history            | list[objects of benefitPeriod]        | all benefits the soldier had (anytime he get a new benefit, it added imidietly to the history) |

---

**beneiftPeriod:**

```
{
startDate: string,
endDate: string,
decisionReason: string,
budgetApproved: boolean, (האם התקציב אושר)
benefitType: string ("giftCard" | "diningHall", can be expand),
details: object
=> if type == giftcard: ({
cardProvider: string, (למשל גודי)
monthlyValue: number, (כמה יש בו לחודש)
validMerchants: list[string] (באילו חנויות אפשר לקנות בו)
})
=> if type == dininigHall: ({
baseId: number (מספר הבסיס שבו יש את חדר האוכל)
kosherLevel: string, (דרגת כשרות)
mealTimes: list[string] (זמני הארוחה)
})
}
```

### BUDGET ALLOCATION

databaseType: progreSQL (supabase) <br>
reason: the structure of the data here is rigid and orderly, there is no need for flexibility, only precision.

| feild           | type                                 | goal                                               |
| --------------- | ------------------------------------ | -------------------------------------------------- |
| id              | number                               | identifier of the row                              |
| unit            | string                               | the unit who gets the budget                       |
| benefitType     | string ("giftCard", "diningHall", ?) | The benefit for which the unit receives the budget |
| month           | string ("YYYY-MM")                   | the budget is for a whole month                    |
| allocatedAmount | number (₪)                           | the amount of the budget                           |

---

### SPEND TRANSACTION

ניצול של עסקאות, בכפוף להקצאת התקציב.
<br>
databaseType: progreSQL (supabase)
reason: the structure of the data here is rigid and orderly, there is no need for flexibility, only precision. in addition, there can be relation between this table to the budget allocation table.

| feild     | type              | goal                                       |
| --------- | ----------------- | ------------------------------------------ |
| id        | int               | identifier of the row                      |
| budgetId  | number            | the budget allocation that this deal using |
| amount    | number            | the amount of the transaction              |
| reason    | null or string    | the goal of the transaction                |
| createdAt | string (iso data) | when the transaction took place            |

---

## ENDPOINTS

### /soldiers

| METHOD | URL                  | DATA                                                                     | GOAL                                        | OUTPUT      |
| ------ | -------------------- | ------------------------------------------------------------------------ | ------------------------------------------- | ----------- |
| POST   | /:soldierId/benefits | {unit, benefitType, details, decisionReason, budgetApproved, startDate?} | create new welfare record, with one benefit | 201+row/409 |
| GET    | /:soldierId/benefits | none                                                                     | get welfare record of the soldier           | 404/200+row |
| PATCH  | /:soldierId/benefits | {benefitType,details,decisionReason,budgetApproved,decisionDate?(today)} | end current benefit and create new one      | 200+row     |

---

rule: in PATCH, if decisionDate is 01/MM/YYYY, and the number of days, passed from 01/01/YYYY, is primary, the row remained with no change, and returns {reverted: true, reason: string}

**is implemented**

| method | status |
| ------ | ------ |
| post   | plan   |
| patch  | plan   |
| get    | plan   |

---

### /budget

| METHOD | URL               | DATA                                        | OUTPUT                                                                            | status |
| ------ | ----------------- | ------------------------------------------- | --------------------------------------------------------------------------------- | ------ |
| POST   | /                 | {unit, benefitType, month, allocatedAmount} | 201+row/409                                                                       | plan   |
| GET    | /                 | queryParams: ?unit, ?month, ?benefitType    | 200+row+{spentAmount, remainingAmount}                                            | plan   |
| GET    | /:id/transactions | null                                        | 404/200+all transaction of this budjetId                                          | plan   |
| POST   | /:id/spend        | body={amount, reason?}                      | if larger then budget:422+{error, remainigAmount}, else: 201+row+{remainigAmount} | plan   |

---

## HOW TO RUN

```
npm start
```
