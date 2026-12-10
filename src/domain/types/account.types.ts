import { Types } from "mongoose";

export const ACCOUNT_TYPES = ["customer", "employee", "supplier"] as const;
export type AccountType = (typeof ACCOUNT_TYPES)[number];

export const ACCOUNT_STATUSES = ["active", "inactive"] as const;
export type AccountStatus = (typeof ACCOUNT_STATUSES)[number];

export const ACCOUNT_TRANSITIONS = {
  active: ["inactive"],
  inactive: ["active"],
} as const;

export interface AccountFields {
  username: string;
  email: string;
  passwordHash: string;
  type: AccountType;
}

export interface AccountProps extends AccountFields {
  status: AccountStatus;
  failedLoginAttempts: number;
  lockedUntil: Date | null;
  lastLoginAt: Date | null;
  passwordChangedAt: Date | null;
  isArchived: boolean;
  archivedAt: Date | null;
}

export interface AccountDocument extends AccountProps {
  readonly _id: Types.ObjectId;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export type AccountPersistenceData = Omit<AccountProps, "passwordHash"> & {
  passwordHash?: string;
};
