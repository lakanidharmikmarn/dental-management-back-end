const mongoose = require("mongoose");

const authSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            unique: true,
            required: true,
            trim: true
        },
        password: {
            type: String
        },
        role: {
            type: String,
            default: 'user'
        },
        refreshToken: {
            type: String,
        },
        otp: {
            type: Number
        },
        isVerified: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
)

const Users = mongoose.model("users", authSchema);
module.exports = Users;