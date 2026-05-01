import mongoose from "mongoose";
const ordersSchema = new Schema(
    {
        user_id: {
            type: Number,
            required: true,
        },
        seller_id: {
            type: Number,
            required: true
        },
        payment_id: {
            type: Number,
            required: true
        },
        products: [
            {
                product_id: {
                    type: Number,
                    required: true
                },
                quantity: {
                    type: Number,
                    required: true,
                    min: 1
                }
            }
        ],
        shipping_address: {
            type: String,
        },
        total_amount: {
            type: String,
            required: true
        },
        status: {
            type: String,
            enum: ["pending", "shipped", "delivered", "cancelled"],
            default: "pending"
        },
        discount: {
            type: Number,
            min: 0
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