import { AccountFields, AccountType } from "@/domain/types/account.types";

export interface ICreateAccountData extends AccountFields {}

export interface IAccountRepository {
  create(data: ICreateAccountData): Promise<unknown>;
  findById(id: string): Promise<unknown | null>;
  findByEmail(email: string): Promise<unknown | null>;
  updateStatus(id: string, status: "active" | "inactive"): Promise<unknown | null>;
  existsByType(id: string, type: AccountType): Promise<boolean>;
}
