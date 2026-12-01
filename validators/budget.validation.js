const { z } = require('zod');

const categories = ["Food", "Transportation", "Housing", "Entertainment", "Utilities", "Healthcare", "Shopping", "Savings", "Personal", "Other"];

const categorySchema = z.object({
    category: z.enum(categories),

    limitKobo: z
        .number("Budget limit must be a number")
        .int("Budget limit must be a whole number")
        .positive("Budget limit must be a positive number or greater than zero")
        .max(Number.MAX_SAFE_INTEGER, "Budget limit must be a safe integer")
});

const createBudgetSchema = z.object({
    name: z.string().trim().min(3, { message: "Budget name is required" }).max(100, { message: "Budget name must be less than 100 characters" }),
    period: z.enum(["Monthly", "Weekly", "custom"], { message: "Invalid budget period" }),
    startDate: z.coerce.date({ message: "Invalid start date" }),
    endDate: z.coerce.date({ message: "Invalid end date" }),
    categories: z.array(categorySchema).min(1, { message: "At least one category is required" }).max(20, { message: "A maximum of 20 categories is allowed" }),
})
.superRefine((date, ctx)=> {
    if(date.endDate <= date.startDate) {
        ctx.addIssue({
            code:"custom",
            path: ["endDate"],
            message: "End date must be after start date"
        });
    }
})

const categoryNames = data.categories.map(
    (item) => item.category
)

if(new Set(categoryNames).size !== categoryNames.length) {
    ctx.addIssue({
        code: "custom",
        path: ["categories"],
        message: "Duplicate categories are not allowed"
    });
}

const total = data.categories.reduce(
    (sum, item) => sum + item.limitKobo, 0
)

if(!Number.isSafeInteger(total) || total <= 0) {
    ctx.addIssue({
        code: "custom",
        path: ["categories"],
        message: "Total budget limit must be a safe integer and greater than zero"
    });
}

module.exports = {
    createBudgetSchema,
    categorySchema
}