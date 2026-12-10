import { AccountEntity } from "@/domain/entities/account.entity";
import { AccountStatus, AccountType } from "@/domain/types/account.types";

export interface ICreateAccountData {
  email: string;
  passwordHash: string;
  type: AccountType;
}

export interface IAccountRepository {
  create(data: ICreateAccountData): Promise<AccountEntity>;
  findById(id: string): Promise<AccountEntity | null>;
  findByEmail(email: string): Promise<AccountEntity | null>;
  updateStatus(id: string, status: AccountStatus): Promise<AccountEntity | null>;
  existsByType(id: string, type: AccountType): Promise<boolean>;
}
