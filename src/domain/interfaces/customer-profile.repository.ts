import { CustomerProfileEntity } from "@/domain/entities/customer-profile.entity";
import { CustomerProfileFields } from "@/domain/types/customer-profile.types";

export interface ICustomerProfileRepository {
  create(data: CustomerProfileFields): Promise<CustomerProfileEntity>;
  findByAccountId(accountId: string): Promise<CustomerProfileEntity | null>;
  updateByAccountId(
    accountId: string,
    data: Partial<Omit<CustomerProfileFields, "accountId">>,
  ): Promise<CustomerProfileEntity | null>;
}
