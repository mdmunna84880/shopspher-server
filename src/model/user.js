import {Schema, model} from "mongoose";

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
        min: 3,
        max: 30
    },
    username: {
        type: String,
        index: true,
        min: 3,
        max: 16,
        required: true
    },
    email: {
        type: String,
        index: true,
        required: true
    },
    password: {
        type: String,
        select: false,
        required: true
    }
});

export const User = model("User", userSchema);