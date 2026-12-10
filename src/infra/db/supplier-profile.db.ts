import { Schema, model } from "mongoose";
import {
  SupplierProfileDocument,
  SUPPLIER_TYPES,
} from "@/domain/types/supplier-profile.types";

const SupplierProfileDB = new Schema<SupplierProfileDocument>(
  {
    accountId: {
      type: Schema.Types.ObjectId,
      ref: "Account",
      required: true,
      unique: true,
      index: true,
    },
    supplierType: {
      type: String,
      required: true,
      enum: { values: SUPPLIER_TYPES, message: "{VALUE} is not a supported supplier type" },
    },
    fullName: {
      type: String,
      trim: true,
      required: function () { return this.supplierType === "individual"; },
    },
    companyName: {
      type: String,
      trim: true,
      required: function () { return this.supplierType === "company"; },
    },
    taxId: { type: String, trim: true, sparse: true },
    contactPerson: { type: String, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    address: { type: String, trim: true },
  },
  { timestamps: true },
);

SupplierProfileDB.index({ supplierType: 1, companyName: 1 });
SupplierProfileDB.index({ supplierType: 1, fullName: 1 });

export const supplierProfileDB = model<SupplierProfileDocument>(
  "SupplierProfile",
  SupplierProfileDB,
);
