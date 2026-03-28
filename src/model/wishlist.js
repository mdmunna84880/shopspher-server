import {Schema, model} from "mongoose";

const wishlistSchema = new Schema({
    productId: {
        type: Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
});

export const Wishlist = model("Wishlist", wishlistSchema);