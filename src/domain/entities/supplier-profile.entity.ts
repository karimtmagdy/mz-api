import { SupplierProfileProps } from "@/domain/types/supplier-profile.types";

export class SupplierProfileEntity {
  public readonly accountId: string;
  public readonly supplierType: SupplierProfileProps["supplierType"];
  public phone: string;
  public email?: string;
  public address?: string;
  public fullName?: string;
  public companyName?: string;
  public taxId?: string;
  public contactPerson?: string;

  constructor(data: SupplierProfileProps) {
    this.accountId = data.accountId;
    this.supplierType = data.supplierType;
    this.phone = data.phone;
    this.email = data.email;
    this.address = data.address;

    if (data.supplierType === "individual") {
      this.fullName = data.fullName;
    } else {
      this.companyName = data.companyName;
      this.taxId = data.taxId;
      this.contactPerson = data.contactPerson;
    }
  }
}
