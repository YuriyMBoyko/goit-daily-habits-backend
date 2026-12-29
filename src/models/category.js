import { Schema, model } from 'mongoose';

const categorySchema = new Schema(  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    collection: "categories",
    timestamps: false,
    versionKey: false,
  }
);

export const Category = model('Category', categorySchema);