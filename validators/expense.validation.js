const {z} = require("zod");

const categories = ["Food", "Transportation", "Housing", "Entertainment", "Utilities", "Healthcare", "Shopping", "Savings", "Personal", "Other"];

const createExpenseSchema = z.object({
    budgetId: z.string().regex(
    /^[0-9a-fA-F]{24}$/, "Invalid budget ID"),

    category: z.enum(categories),

    amountKobo: z
        .number()
        .int("Expense amount must be a whole number")
        .positive("Expense amount must be a positive number or greater than zero")
        .max(Number.MAX_SAFE_INTEGER, "Expense amount must be a safe integer"),

    description: z
        .string()
        .trim()
        .min(3, "Description must be at least 3 characters long")
        .max(250),

    
    expenseDate: z.coerce.date().optional(),

    paymentMethod: z.enum(["Cash", "Card", "Bank Transfer", "Mobile Payment", "Other"], { message: "Invalid payment method" }).optional(),

})


const updateExpenseSchema = z
    .object({
        category: z.enum(categories).optional(),

        amountKobo: z
            .number()
            .int("Expense amount must be a whole number")
            .positive("Expense amount must be a positive number or greater than zero")
            .max(Number.MAX_SAFE_INTEGER, "Expense amount must be a safe integer")
            .optional(),

        description: z
            .string()
            .trim()
            .min(3, "Description must be at least 3 characters long")
            .max(250)
            .optional(),

        expenseDate: z.coerce.date().optional(),

        paymentMethod: z.enum(["Cash", "Card", "Bank Transfer", "Mobile Payment", "Other"], { message: "Invalid payment method" }).optional(),
    })
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one field must be provided for update",
    });

    module.exports = {
        createExpenseSchema,
        updateExpenseSchema
    }