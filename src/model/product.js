/** @format */

import { Schema, model } from "mongoose";
import { Counter } from "./counter";

const productSchema = new Schema({
  id: {
    type: Number,
    unique: true,
    index: true
  },
  title: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    index: true,
    enum: ["electronics", "jewelery", "men's clothing", "women's clothing"]
  },
  image: {
    type: String,
    required: true
  },
  rating: {
    rate: {
      type: Number,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      min: 0
    }
  }
});

productSchema.pre("save", async function (next) {
  if (!this.isNew) return next();

  try {
    const counter = await Counter.findOneAndUpdate(
      { _id: "productId" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    this.id = counter.seq;
    next();
  } catch (err) {
    next(err);
  }
});

export const Product = model("Product", productSchema);
