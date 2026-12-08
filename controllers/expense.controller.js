const {
    createExpense,
    getMyExpenses,
    getExpenseById,
    updateExpense,
    deleteExpense
} = require("../services/expense.service");

//CREATE EXPENSE
const createMyExpense = async (req, res, next) =>{
    try {
        const expense = await createExpense(
            req.user._id,
            req.body
        );

        return res.status(201).json({
            success: true,
            message: "Expense recorded successfully",
            data: expense,
        })
    } catch (error) {
        next(error);
    }
}

//GET ALL EXPENSES
const getMyExpenseList = async (req, res, next) =>{
    try {
        const expense = await getMyExpense(
            req.user._id,
        );

        return res.status(201).json({
            success: true,
            count: expenses.length,
            data: expense,
        })
    } catch (error) {
        next(error);
    }
}

//GET ONE EXPENSES
const getMyExpense = async (req, res, next) =>{
    try {
        const expense = await getMyExpenseById(
            req.user._id,
            req.params.id,
        );

        return res.status(201).json({
            success: true,
            data: expense,
        })
    } catch (error) {
        next(error);
    }
}


//GET UPDATE EXPENSES
const updateMyExpense = async (req, res, next) =>{
    try {
        const expense = await updateExpense(
            req.user._id,
            req.params.id,
            req.body
        );

        return res.status(201).json({
            success: true,
            message: "Expenese updated successfully",
            data: expense,
        })
    } catch (error) {
        next(error);
    }
}

//DELETE EXPENSES
const deleteMyExpense = async (req, res, next) =>{
    try {
        const expense = await deleteExpense(
            req.user._id,
            req.params.id,
        );

        return res.status(201).json({
            success: true,
            message: "Expenese deleted successfully",
            data: expense,
        })
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createMyExpense,
    getMyExpense,
    getMyExpenseList,
    updateMyExpense,
    deleteMyExpense
}