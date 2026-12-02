const {createBudget, getMyBudgets, getBudgetById, updateBudget, cancelBudget} = require("../services/budget.service");

//CREATE
const createMyBudget = async(req, res, next)=>{
    try {
        const budget = await createBudget(
            req.user._id,
            req.body
        )

        return res.status(201).json({
            success: true,
            message: "Budget created successfully",
            data: budget,
        })
    } catch (error) {
        next(error)
    }
}

//GET ALL
const getMyBudgetList = async(req, res, next)=>{
    try {
        const budgets = await getMyBudgets(
            req.user._id,
        )

        return res.status(200).json({
            success: true,
            count: budgets.length,
            data: budgets,
        })
    } catch (error) {
        next(error)
    }
}


//GET ONE
const getMyBudget = async(req, res, next)=>{
    try {
        const budget = await getBudgetById(
            req.user._id,
            req.params.id
        )

        return res.status(200).json({
            success: true,
            data: budgets,
        })
    } catch (error) {
        next(error)
    }
}


//UPDATE
const updateMyBudget = async(req, res, next)=>{
    try {
        const budget = await updateBudget(
            req.user._id,
            req.params.id,
            req.body
        )

        return res.status(200).json({
            success: true,
            message: "Budget updated successfully",
            data: budgets,
        })
    } catch (error) {
        next(error)
    }
}


//CANCEL
const cancelMyBudget = async(req, res, next)=>{
    try {
        const budget = await cancelBudget(
            req.user._id,
            req.params.id,
        )

        return res.status(200).json({
            success: true,
            message: "Budget cancelled successfully",
            data: budgets,
        })
    } catch (error) {
        next(error)
    }
}

module.exports = {
    createMyBudget,
    getMyBudgetList,
    getMyBudget,
    updateMyBudget,
    cancelMyBudget
}