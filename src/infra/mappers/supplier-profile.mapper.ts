import { SupplierProfileEntity } from "@/domain/entities/supplier-profile.entity";
import {
  SupplierProfileDocument,
  SupplierProfileProps,
} from "@/domain/types/supplier-profile.types";

export class SupplierProfileMapper {
  static toDomain(doc: SupplierProfileDocument): SupplierProfileEntity {
    const common = {
      accountId: doc.accountId.toString(),
      phone: doc.phone,
      ...(doc.email ? { email: doc.email } : {}),
      ...(doc.address ? { address: doc.address } : {}),
    };

    const data: SupplierProfileProps =
      doc.supplierType === "individual"
        ? { ...common, supplierType: "individual", fullName: doc.fullName ?? "" }
        : {
            ...common,
            supplierType: "company",
            companyName: doc.companyName ?? "",
            ...(doc.taxId ? { taxId: doc.taxId } : {}),
            ...(doc.contactPerson ? { contactPerson: doc.contactPerson } : {}),
          };

    return new SupplierProfileEntity(data);
  }
}
