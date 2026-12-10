import { AggregateRoot } from "@/domain/shared/aggregate-root";
import {
  AccountProps,
  AccountStatus,
  ACCOUNT_TRANSITIONS,
} from "@/domain/types/account.types";

export class AccountEntity extends AggregateRoot<
  AccountStatus,
  typeof ACCOUNT_TRANSITIONS
> {
  public readonly email: string;
  public readonly passwordHash: string;
  public readonly type: AccountProps["type"];

  constructor(params: {
    id: string;
    data: AccountProps;
    createdAt: Date;
    updatedAt: Date;
  }) {
    super({
      id: params.id,
      status: params.data.status,
      transitions: ACCOUNT_TRANSITIONS,
      createdAt: params.createdAt,
      updatedAt: params.updatedAt,
      isArchived: params.data.isArchived,
      archivedAt: params.data.archivedAt,
    });

    this.email = params.data.email;
    this.passwordHash = params.data.passwordHash;
    this.type = params.data.type;
  }
}
