import { UseCase } from "@/common/use-case";
import {
  CreateSupplierAccountData,
  ISupplierAccountRepository,
} from "@/domain/interfaces/supplier-account.repository";
import { AccountEntity } from "@/domain/entities/account.entity";
import { SupplierProfileEntity } from "@/domain/entities/supplier-profile.entity";

export type CreateSupplierAccountResult = {
  account: AccountEntity;
  profile: SupplierProfileEntity;
};

export class CreateSupplierAccountUC extends UseCase<
  CreateSupplierAccountData,
  CreateSupplierAccountResult
> {
  constructor(private readonly repo: ISupplierAccountRepository) {
    super();
  }

  async execute(
    data: CreateSupplierAccountData,
  ): Promise<CreateSupplierAccountResult> {
    return this.repo.createSupplierAccount(data);
  }
}
