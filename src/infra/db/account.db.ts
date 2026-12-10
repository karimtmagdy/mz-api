import { Schema, model } from "mongoose";
import { AccountDocument, ACCOUNT_STATUSES, ACCOUNT_TYPES } from "@/domain/types/account.types";
import { archiveFields } from "@/infra/db/fields/archive.field";

const AccountDB = new Schema<AccountDocument>(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      minlength: [3, "username must be at least 3 characters"],
      maxlength: [50, "username must be at most 50 characters"],
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      immutable: true,
      index: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    type: {
      type: String,
      required: true,
      enum: { values: ACCOUNT_TYPES, message: "{VALUE} is not a supported account type" },
      index: true,
    },
    status: {
      type: String,
      required: true,
      enum: { values: ACCOUNT_STATUSES, message: "{VALUE} is not a supported account status" },
      default: "active",
      index: true,
    },
    failedLoginAttempts: { type: Number, default: 0, min: 0 },
    lockedUntil: { type: Date, default: null },
    lastLoginAt: { type: Date, default: null },
    passwordChangedAt: { type: Date, default: null },
    ...archiveFields,
  },
  { timestamps: true },
);

AccountDB.index({ type: 1, status: 1, isArchived: 1 });

export const accountDB = model<AccountDocument>("Account", AccountDB);
