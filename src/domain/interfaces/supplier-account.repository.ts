import { AccountEntity } from "@/domain/entities/account.entity";
import { SupplierProfileEntity } from "@/domain/entities/supplier-profile.entity";
import { SupplierProfileInput } from "@/domain/types/supplier-profile.types";

export interface CreateSupplierAccountData {
  username: string;
  email: string;
  password: string;
  profile: SupplierProfileInput;
}

export interface ISupplierAccountRepository {
  createSupplierAccount(
    data: CreateSupplierAccountData,
  ): Promise<{ account: AccountEntity; profile: SupplierProfileEntity }>;
}
