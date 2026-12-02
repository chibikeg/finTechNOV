const Budget = require("../models/budget.model");

const createError = (message, statusCode = 400) => {
    const error = new Error( message );
    error.statusCode = statusCode;
    return error;
}

//CREATE BUDGET
const createBudget = async (userId, budgetData) => {
    const {name, period, startDate, endDate, categories} = budgetData;

    //Calculate total category allocation
    const totalLimitKobo = categories.reduce((sum, item) => sum + item.limitKobo, 0);

    if(!Number.isSafeInteger(totalLimitKobo)){
        throw createError("Total budget exceeds the safe integer limit", 400);
    }

    //Check for an exisiting active budget with the same period
    //Users may create multiple budgets, but we prevent exact duplicates for the same period

    const existingBudget = await Budget.findOne({
        user: userId,
        startDate,
        endDate,
        status: "active"
    })

    if(existingBudget){
        throw createError(
            "An active budget already exists for these dates", 400
        )
    }

    const budget = await Budget.create({
        user: userId,
        name,
        period,
        startDate,
        endDate,
        categories,
        totalLimitKobo,
        status: "active"    
    })

    return budget;
}

//GET ALL USERS BUDGETS
const getMyBudgets = async (userId) => {
    const budgets = await Budget.find({
        user: userId
    }).sort({ startDate: -1 }).select("-__v");

    return budgets
}

//GET A SINGLE BUDGET
const getBudgetById = async (userId, budgetId) => {
    const budget = await Budget.find({
        _id: budgetId,
        user: userId
    }).sort({ startDate: -1 }).select("-__v");

    if(!budget){
        throw createError("Budget not found", 404)
    }

    return budget;
}

const updateBudget = async ( userId, budgetId, updateData ) => {
    const budget = await Budget.findOne({
    _id: budgetId,
    user: userId
    })

    if (!budget){
        throw createError("Budget not found", 404)
    }

    if (budget.status !== "active"){
        throw createError ("Only active budgets can be updated", 400)
    }

    const allowedFields = ["name", "period", "startDate", "endDate", "categories"];

    for(const field of allowedFields){
        if(updateData[field] !== undefined){
            budget[field] = updateData[field];
        }
    }

    if(budget.endDate <= budget.startDate){
        throw createError("End date must be after start date", 400)
    }

    if(budget.categories.length === 0){
        throw createError("At least one category is required", 400)
    }

    const categoroyNames = budget.categories.map((item) => item.category);

    if(new Set(categoroyNames).size !== categoroyNames.length){
        throw createError("Duplicate categories are not allowed", 400)
    }

    budget.totalLimitKobo = budget.categories.reduce(
        (sum, item) => sum + item.limitKobo, 0
    )

    if(
        !Number.isSafeInteger(budget.totalLimitKobo) ||
        budget.totalLimitKobo <= 0
    ){
        throw createError ("invalid total budget limit", 400)
    }

    await budget.save();

    return budget;

}

const cancelBudget = async (userId, budgetId) => {
    const budget = await Budget.findOne({
        _id: budgetId,
        user: userId
    })

    if (!budget){
        throw createError("Budget not found", 404)
    }

    if (budget.status !== "active"){
        throw createError ("Only active budgets can be canceled", 400)
    }

    budget.status = "cancelled"
    await budget.save()

    return budget
}

module.exports = {
    createBudget,
    getMyBudgets,
    getBudgetById,
    updateBudget,
    cancelBudget
}