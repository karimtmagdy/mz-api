import { CustomerProfileEntity } from "@/domain/entities/customer-profile.entity";
import {
  CustomerProfileDocument,
  CustomerProfileFields,
} from "@/domain/types/customer-profile.types";

export class CustomerProfileMapper {
  static toDomain(doc: CustomerProfileDocument): CustomerProfileEntity {
    const data: CustomerProfileFields = {
      accountId: doc.accountId.toString(),
      firstName: doc.firstName,
      lastName: doc.lastName,
      ...(doc.phone ? { phone: doc.phone } : {}),
    };

    return new CustomerProfileEntity(data);
  }
}
