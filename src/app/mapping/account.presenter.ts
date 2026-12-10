import { AccountEntity } from "@/domain/entities/account.entity";

export interface AccountResponse {
  id: string;
  username: string;
  email: string;
  type: AccountEntity["type"];
  status: AccountEntity["status"];
  createdAt: Date;
  updatedAt: Date;
}

export class AccountPresenter {
  static toResponse(entity: AccountEntity): AccountResponse {
    return {
      id: entity.id,
      username: entity.username,
      email: entity.email,
      type: entity.type,
      status: entity.status,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
