const express = require('express');
const router = express.Router();
const { createMyBudget, getMyBudgetList, getMyBudget, updateMyBudget, cancelMyBudget } = require('../controllers/budget.controller');
const validate = require('../middlewares/validate.middleware');
const protect = require('../middlewares/auth.middleware');
const {createBudgetSchema, categorySchema } = require('../validators/budget.validation');

//All budget routes require authentication
router.use(protect);

//Create a new budget
router.post("/", validate(createBudgetSchema), createMyBudget);

//Get all budgets for the authenticated user
router.get("/", getMyBudgetList);

//Get a specific budget for the authenticated user
router.get("/:id", getMyBudget);

//Update a specific budget for the authenticated user
router.put("/:id", validate(categorySchema), updateMyBudget);

//Cancel a specific budget for the authenticated user
router.delete("/:id", cancelMyBudget);

module.exports = router;