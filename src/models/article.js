import { Schema, model } from 'mongoose';

const articleSchema = new Schema(  {
    img: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    article: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    rate: {
      type: Number,
      default: 0,
    },
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
  },
  {
    collection: "articles",
    timestamps: true, 
    versionKey: false,
  },
);

articleSchema.index({ category: 1, rate: -1, date: -1 });

export const Article = model('Article', articleSchema);