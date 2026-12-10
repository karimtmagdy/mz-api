import { SupplierProfileEntity } from "@/domain/entities/supplier-profile.entity";
import {
  SupplierProfileInput,
  SupplierProfilePatch,
  SupplierProfileProps,
} from "@/domain/types/supplier-profile.types";

export type UpdateSupplierProfileData = SupplierProfilePatch;

export interface ISupplierProfileRepository {
  create(data: SupplierProfileProps): Promise<SupplierProfileEntity>;
  findByAccountId(accountId: string): Promise<SupplierProfileEntity | null>;
  existsByAccountId(accountId: string): Promise<boolean>;
  updateByAccountId(
    accountId: string,
    data: UpdateSupplierProfileData,
  ): Promise<SupplierProfileEntity | null>;
  replaceByAccountId(
    accountId: string,
    data: SupplierProfileInput,
  ): Promise<SupplierProfileEntity | null>;
}
