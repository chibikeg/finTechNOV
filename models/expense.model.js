const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },

        budget: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Budget",
            required: true,
        },

        category: {
            type: String,
            enum: ["Food", "Transportation", "Housing", "Entertainment", "Utilities", "Healthcare", "Shopping", "Savings", "Personal", "Other"],
            required: true,    
        },

        amountKobo: {
            type: Number,
            required: true,
            min: 1,
            validate: {
                validator: Number.isSafeInteger,
                message: "Expense amount must be a safe integer"
            }
        },

        description: {
            type: String,
            trim: true,
            maxlength: 500,
            required: true
        },

        expenseDate: {
            type: Date,
            required: true,
            default: Date.now
        },

        paymentMethod: {
            type: String,
            enum: ["Cash", "Credit Card", "Debit Card", "Bank Transfer", "Mobile Payment", "Other"],
            default: "Other"
        }
    },
    {
        timestamps: true
    }
);

//Retrieve a user's expenses in date order
expenseSchema.index({
    user: 1,
    expenseDate: -1,
});

//Retrieve expenses belonging to a particular budget
expenseSchema.index({
    budget: 1,
    category: 1,
    expenseDate: -1,
})

const Expense = mongoose.model("Expense", expenseSchema);

module.exports = Expense;