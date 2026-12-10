import { SupplierProfileEntity } from "@/domain/entities/supplier-profile.entity";
import { SupplierProfileProps } from "@/domain/types/supplier-profile.types";

export interface ISupplierProfileRepository {
  create(data: SupplierProfileProps): Promise<SupplierProfileEntity>;
  findByAccountId(accountId: string): Promise<SupplierProfileEntity | null>;
  updateByAccountId(
    accountId: string,
    data: Partial<SupplierProfileProps>,
  ): Promise<SupplierProfileEntity | null>;
}
