import { AccountEntity } from "@/domain/entities/account.entity";
import { AccountStatus, AccountType } from "@/domain/types/account.types";

export interface ICreateAccountData {
  username: string;
  email: string;
  password: string;
  type: AccountType;
}

export interface IAccountRepository {
  create(data: ICreateAccountData): Promise<AccountEntity>;
  findById(id: string): Promise<AccountEntity | null>;
  findByEmail(email: string): Promise<AccountEntity | null>;
  verifyPassword(email: string, candidate: string): Promise<boolean>;
  updateStatus(id: string, status: AccountStatus): Promise<AccountEntity | null>;
  existsByType(id: string, type: AccountType): Promise<boolean>;
}
