const mongoose = require('mongoose');

const Expense = require("../models/expense.model");
const Budget = require("../models/budget.model");

const createError = (message, statusCode = 400)=>{
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

//CREATE EXPENSE
const createExpense = async (userId, expenseData) =>{
const {
    budgetId,
    category,
    amountKobo,
    description,
    expenseDate,
    paymentMethod
} = expenseData;

//1. Find the budget belonging to this user
const budget = await Budget.findOne({
    _id: budgetId,
    user: userId,
})

if(!budget){
    throw createError ("Budget not found", 404)
}

//2. Ensure the budget is active
if(budget.status !== "active"){
    throw createError(
        "Expenses cannot be recorded against an inactive budget"
    )
}

//3. Determine the espense Date
const date = expenseDate || new Date();

//4. Ensure the expense falls within the budget period
if(date < budget.startDate || date > budget.endDate){
    throw createError(
        "Expense date must fall within the budget period"
    )
}

//5. Ensure the category exists in the budget
const budgetCategory = budget.categories.find(
    (item) => item.category === category
);

if(!budgetCategory){
    throw createError(
        "This category is not included in the selected budget"
    )
}

//Create the expenses
const expense = await Expense.create({
    user: userId,
    budget: budget._id,
    category,
    amountKobo,
    description,
    expenseDate: date,
    paymentMethod: paymentMethod || "other",
})
}


//GET ALL USER EXPENSES
const getMyExpenses = async (userId) => {
    const expenses = await Expense.find({
        user: userId,
    }).populate("budget", "name period").sort({expenseDate: -1})

    return expenses;
};

//GET ONE EXPENSE
const getExpenseById = async (userId, expenseId) => {
    const expense = await Expense.findOne({
        _id: expenseId,
        user: userId,
    }).populate("budget", "name period");

    if(!expense){
        throw createError("Expense not found", 404)
    }

    
    return expense;
}

//UPDATE EXPENSE
const updateExpense = async(userId, expenseId, updateDate) =>{
    const expense = await Expense.findOne({
        _id: expenseId,
        user: userId,      
    })

    if(!expense){
        throw createError("Expense not found", 404)
    }

    const budget = await Budget.findOne({
        _id: expense.budget,
        user: userId,
    });

    if(!budget){
        throw createError("Expense not found", 404)
    }

    if(budget.status !== "active"){
        throw createError ("Expenses under an inactive budget cannot be updated")
    }

    //Only update fields explicitly supplied by the client.
    const allowedFields = [
        "category",
        "amountKobo",
        "description",
        "expenseDate",
        "paymentMethod"
    ];

    for (const field of allowedFields){
        if(updateData[field] !== undefined){
            expense[field] = updateData[field]
        }
    }

    //Revalidate the final category, including when it was not changed.
    const budgetCategory = budget.categories.find(
        (item) => item.category === expense.category
    );

    if(!budgetCategory){
        throw createError(
            "This category is not included in the selected budget"
        )
    }

    //Revalidate the final expense date.
    if(
        expense.expenseDate < budget.startDate ||
        expense.expenseDate > budget.endDate
    ){
        throw createError(
            "Expense date must fall within the budget period"
        )
    }

    await expense.save();

    return expense;
}


//DELETE EXPENSE
const deleteExpense = async (userId, expenseId) => {
    const expense = await Expense.findOne({
        _id: expenseId,
        user: userId
    });

    if(!expense){
        throw createError("Expense not found", 404)
    }

    const budget = await Budget.findOne({
        _id: expense.budget,
        user: userId,
    })

    if(!budget){
        throw createError("Associated budget not found", 404)
    }

    if(budget.status !== "active"){
        throw createError(
            "Expenses under an inactive budget cannot be deleted"
        )
    }

    await expense.deleteOne();

    return expense;

}

module.exports = {
    createExpense,
    getMyExpenses,
    getExpenseById,
    updateExpense,
    deleteExpense

}