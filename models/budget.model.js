const mongoose = require("mongoose");

const budgetCategorySchema = new mongoose.Schema(
    {
        category: {
            type: String,
            enum: ["Food", "Transportation", "Housing", "Entertainment", "Utilities", "Healthcare", "Shopping", "Savings", "Personal", "Other"],
            required: true,    
        }, 

        limitKobo: {
            type: Number,
            required: true,
            min: 1,
            validate: {
                validator: Number.isSafeInteger,
                message: "Budget limit must be a safe integer"
            }
        },
    },

    {
      _id: false,
    }
)

const budgetSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },

        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        }, 

        period: {
            type: String,
            enum: ["Monthly", "Weekly", "custom"],
            required: true
        },

        startDate: {
            type: Date,
            required: true
        },

        endDate: {
            type: Date,
            required: true
        },

        totalLimitKobo: {
            type: Number,
            required: true,
            min: 1,
            validate: {
                validator: Number.isSafeInteger,
                message: "Total budget limit must be a safe integer"
            }
        },

        categories: {
            type: [budgetCategorySchema],
            validate: {
                validator: function(categories) {
                    return categories.length > 0;
                },
                message: "At least one category is required"
            }
        },

        status: {
            type: String,
            enum: ["active", "completed", "cancelled"],
            default: "active"
        }
    },
    {
        timestamps: true
    }
)

//Help retrive budget for a specific user and period
budgetSchema.index(
    {user: 1,  startDate: -1, },
)

const Budget = mongoose.model("Budget", budgetSchema);

module.exports = Budget;