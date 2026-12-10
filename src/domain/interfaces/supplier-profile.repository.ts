import { SupplierProfileEntity } from "@/domain/entities/supplier-profile.entity";
import {
  SupplierProfileProps,
  SupplierType,
} from "@/domain/types/supplier-profile.types";

export type UpdateSupplierProfileData = Partial<
  Omit<SupplierProfileProps, "accountId" | "supplierType">
>;

export interface ISupplierProfileRepository {
  create(data: SupplierProfileProps): Promise<SupplierProfileEntity>;
  findByAccountId(accountId: string): Promise<SupplierProfileEntity | null>;
  existsByAccountId(accountId: string): Promise<boolean>;
  updateByAccountId(
    accountId: string,
    data: UpdateSupplierProfileData,
  ): Promise<SupplierProfileEntity | null>;
  updateSupplierType(
    accountId: string,
    supplierType: SupplierType,
  ): Promise<SupplierProfileEntity | null>;
}
