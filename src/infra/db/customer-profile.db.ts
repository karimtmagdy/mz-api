import { Schema, model } from "mongoose";
import { CustomerProfileDocument } from "@/domain/types/customer-profile.types";

const CustomerProfileDB = new Schema<CustomerProfileDocument>(
  {
    accountId: {
      type: Schema.Types.ObjectId,
      ref: "Account",
      required: true,
      unique: true,
      index: true,
    },
    firstName: { type: String, required: true, trim: true, minlength: 2 },
    lastName: { type: String, required: true, trim: true, minlength: 2 },
    phone: { type: String, trim: true },
  },
  { timestamps: true },
);

export const customerProfileDB = model<CustomerProfileDocument>(
  "CustomerProfile",
  CustomerProfileDB,
);
