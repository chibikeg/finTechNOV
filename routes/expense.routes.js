const express = require("express");
const { 
    createMyExpense,
    getMyExpense,
    getMyExpenseList,
    updateMyExpense,
    deleteMyExpense } = require("../controllers/expense.controller");

const protect = require("../middlewares/auth");
const validate = require("../middlewares/validation");

const { createExpenseSchema,
        updateExpenseSchema} = require("../validators/expense.validation")

const router = express.Router();

//Every expense endpoint requires authentication
router.use(protect);

//Create an expense
router.post("/", validate(createExpenseSchema), createMyExpense);

//Get all expense
router.get("/", getMyExpenseList);

//Get one expense
router.get(":/id", getMyExpense);

//Update an expense
router.patch("/:id", validate(updateExpenseSchema), updateMyExpense);

//Delete an Expense
router.delete("/:id", deleteMyExpense);

module.exports = router;