import mongoose from "mongoose";

const paymentsSchema = new Schema(
    {
        order_id: {
            type: Number,
            required: true
        },
        gateway: {
            type: String,
            required: true
        },
        status: {
            type: String,
            enum: ["pending", "completed", "failed"],
            default: "pending"
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true,
        versionKey: true
    }
)

const payments = mongoose.model("payments", paymentsSchema);
module.exports = payments;