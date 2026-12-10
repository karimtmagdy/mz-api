import { Model, Types } from "mongoose";
import { CustomerProfileEntity } from "@/domain/entities/customer-profile.entity";
import { ICustomerProfileRepository } from "@/domain/interfaces/customer-profile.repository";
import {
  CustomerProfileDocument,
  CustomerProfileFields,
} from "@/domain/types/customer-profile.types";
import { CustomerProfileMapper } from "@/infra/mappers/customer-profile.mapper";
import { customerProfileDB } from "@/infra/db/customer-profile.db";

export class CustomerProfileRepo implements ICustomerProfileRepository {
  constructor(private readonly db: Model<CustomerProfileDocument>) {}

  async create(data: CustomerProfileFields): Promise<CustomerProfileEntity> {
    const doc = await this.db.create({
      ...data,
      accountId: new Types.ObjectId(data.accountId),
    });
    return CustomerProfileMapper.toDomain(doc.toObject());
  }

  async findByAccountId(accountId: string): Promise<CustomerProfileEntity | null> {
    if (!Types.ObjectId.isValid(accountId)) return null;
    const doc = await this.db.findOne({ accountId }).lean<CustomerProfileDocument>();
    return doc ? CustomerProfileMapper.toDomain(doc) : null;
  }

  async updateByAccountId(
    accountId: string,
    data: Partial<Omit<CustomerProfileFields, "accountId">>,
  ): Promise<CustomerProfileEntity | null> {
    if (!Types.ObjectId.isValid(accountId)) return null;
    const doc = await this.db
      .findOneAndUpdate(
        { accountId },
        { $set: data },
        { new: true, runValidators: true },
      )
      .lean<CustomerProfileDocument>();
    return doc ? CustomerProfileMapper.toDomain(doc) : null;
  }
}

export const customerProfileRepo = new CustomerProfileRepo(customerProfileDB);
