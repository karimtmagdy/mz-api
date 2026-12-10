import { Types } from "mongoose";

export interface CustomerProfileFields {
  accountId: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface CustomerProfileDocument {
  readonly _id: Types.ObjectId;
  accountId: Types.ObjectId;
  firstName: string;
  lastName: string;
  phone?: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
