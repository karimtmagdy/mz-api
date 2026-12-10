import { AccountEntity } from "@/domain/entities/account.entity";
import {
  AccountDocument,
  AccountProps,
} from "@/domain/types/account.types";

export class AccountMapper {
  static toDomain(doc: AccountDocument): AccountEntity {
    const data: AccountProps = {
      username: doc.username,
      email: doc.email,
      passwordHash: doc.passwordHash,
      type: doc.type,
      status: doc.status,
      failedLoginAttempts: doc.failedLoginAttempts,
      lockedUntil: doc.lockedUntil ?? null,
      lastLoginAt: doc.lastLoginAt ?? null,
      passwordChangedAt: doc.passwordChangedAt ?? null,
      isArchived: doc.isArchived ?? false,
      archivedAt: doc.archivedAt ?? null,
    };

    return new AccountEntity({
      id: doc._id.toString(),
      data,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  static toPersistence(entity: AccountEntity) {
    return {
      username: entity.username,
      email: entity.email,
      type: entity.type,
      status: entity.status,
      failedLoginAttempts: entity.failedLoginAttempts,
      lockedUntil: entity.lockedUntil,
      lastLoginAt: entity.lastLoginAt,
      passwordChangedAt: entity.passwordChangedAt,
      isArchived: entity.isArchived,
      archivedAt: entity.archivedAt,
    };
  }
}
