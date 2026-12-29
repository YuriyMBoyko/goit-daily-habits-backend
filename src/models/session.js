import { Schema, model } from 'mongoose';

const sessionSchema = new Schema(  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    accessToken: {
      type: String,
      required: true,
      trim: true,
    },

    refreshToken: {
      type: String,
      required: true,
      trim: true,
    },

    accessTokenValidUntil: {
      type: Date,
      required: true,
    },

    refreshTokenValidUntil: {
      type: Date,
      required: true,
    },
  },
  { 
    collection: "sessions",
    timestamps: true, 
    versionKey: false 
  },
);


export const Session = model('Session', sessionSchema);