import mongooes from "mongoose";

const productsSchema = new Schema(
    {
        category_id: {
            type: Number,
            required: true
        },
        subcategory_id: {
            type: Number,
            required: true
        },
        variant_id: {
            type: Number,
            required: true
        },
        name: {
            type: String,
            required: true,
            unique: true
        },
        description: {
            type: String,
        },
        isActive : {
            type: Boolean,
            default: true
        }
    },
    {
        timestemps: true,
        varsionKey: true
    }
)

const products = mongooes.model("products", productsSchema);
module.exports = products;