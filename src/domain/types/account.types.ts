export const ACCOUNT_TYPES = ["customer", "employee", "supplier"] as const;
export type AccountType = (typeof ACCOUNT_TYPES)[number];

export const ACCOUNT_STATUSES = ["active", "inactive"] as const;
export type AccountStatus = (typeof ACCOUNT_STATUSES)[number];

export interface AccountFields {
  email: string;
  passwordHash: string;
  type: AccountType;
  status: AccountStatus;
}

export interface AccountProps extends AccountFields {
  isArchived: boolean;
  archivedAt: Date | null;
}

export type AccountPersistenceData = AccountFields & {
  isArchived: boolean;
  archivedAt: Date | null;
};
