import mongoose, { Schema, InferSchemaType} from "mongoose";

export interface IUser {
  name: string;

  email: string;

  avatar?: string;

  password?: string;

  provider: "local" | "google" | "github";

  googleId?: string;

  githubId?: string;

  isVerified: boolean;

  verificationToken?: string;

  passwordResetToken?: string;

  passwordResetExpires?: Date;

  isOnline: boolean;

  lastSeen?: Date;

  createdAt: Date;

  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    avatar: {
      type: String,
      default: "",
    },

    password: {
      type: String,
      minlength: 6,
      select: false,
    },

    provider: {
      type: String,
      enum: ["local", "google", "github"],
      default: "local",
    },

    googleId: {
      type: String,
      default: null,
    },

    githubId: {
      type: String,
      default: null,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    verificationToken: {
      type: String,
      default: null,
    },

    passwordResetToken: {
      type: String,
      default: null,
    },

    passwordResetExpires: {
      type: Date,
      default: null,
    },

    isOnline: {
      type: Boolean,
      default: false,
    },

    lastSeen: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export type IUser = InferSchemaType<typeof UserSchema>;

const User = mongoose.model("User", UserSchema);

export default User;