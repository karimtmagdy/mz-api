import { Types } from "mongoose";

export const SUPPLIER_TYPES = ["individual", "company"] as const;
export type SupplierType = (typeof SUPPLIER_TYPES)[number];

export interface SupplierContactFields {
  accountId: string;
  supplierType: SupplierType;
  phone: string;
  email?: string;
  address?: string;
}

export interface IndividualSupplierProfile extends SupplierContactFields {
  supplierType: "individual";
  fullName: string;
}

export interface CompanySupplierProfile extends SupplierContactFields {
  supplierType: "company";
  companyName: string;
  taxId?: string;
  contactPerson?: string;
}

export type SupplierProfileProps =
  | IndividualSupplierProfile
  | CompanySupplierProfile;

export interface SupplierProfileDocument {
  readonly _id: Types.ObjectId;
  accountId: Types.ObjectId;
  supplierType: SupplierType;
  fullName?: string;
  companyName?: string;
  taxId?: string;
  contactPerson?: string;
  phone: string;
  email?: string;
  address?: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
