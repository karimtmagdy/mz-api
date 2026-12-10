import { SupplierProfileProps } from "@/domain/types/supplier-profile.types";

export interface ISupplierProfileRepository {
  create(data: SupplierProfileProps): Promise<SupplierProfileProps>;
  findByAccountId(accountId: string): Promise<SupplierProfileProps | null>;
  updateByAccountId(
    accountId: string,
    data: Partial<SupplierProfileProps>,
  ): Promise<SupplierProfileProps | null>;
}
