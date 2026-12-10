export type SupplierType = "individual" | "company";

export interface SupplierContactFields {
  accountId: string;
  supplierType: SupplierType;
  phone: string;
  email?: string;
  address?: string;
}

export interface IndividualSupplierProfile extends SupplierContactFields {
  supplierType: "individual";
  fullName: string;
}

export interface CompanySupplierProfile extends SupplierContactFields {
  supplierType: "company";
  companyName: string;
  taxId?: string;
  contactPerson?: string;
}

export type SupplierProfileProps =
  | IndividualSupplierProfile
  | CompanySupplierProfile;
