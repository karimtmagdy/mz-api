import { CustomerProfileFields } from "@/domain/types/customer-profile.types";

export class CustomerProfileEntity {
  public readonly accountId: string;
  public firstName: string;
  public lastName: string;
  public phone?: string;

  constructor(data: CustomerProfileFields) {
    this.accountId = data.accountId;
    this.firstName = data.firstName;
    this.lastName = data.lastName;
    this.phone = data.phone;
  }
}
