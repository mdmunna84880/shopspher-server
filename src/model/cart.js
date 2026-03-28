import {Schema, model} from 'mongoose';

const cartSchema = new Schema({
    productId: {
        type: Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    quantity: {
        type: Number,
        min: 1,
        default: 1
    }
});

export const Cart = model("Cart", cartSchema);