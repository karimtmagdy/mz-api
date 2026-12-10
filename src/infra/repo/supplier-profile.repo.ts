import { Model, Types } from "mongoose";
import {
  ISupplierProfileRepository,
  UpdateSupplierProfileData,
} from "@/domain/interfaces/supplier-profile.repository";
import {
  SupplierProfileDocument,
  SupplierProfileInput,
  SupplierProfileProps,
} from "@/domain/types/supplier-profile.types";
import { SupplierProfileEntity } from "@/domain/entities/supplier-profile.entity";
import { SupplierProfileMapper } from "@/infra/mappers/supplier-profile.mapper";
import { supplierProfileDB } from "@/infra/db/supplier-profile.db";

export class SupplierProfileRepo implements ISupplierProfileRepository {
  constructor(private readonly db: Model<SupplierProfileDocument>) {}

  async create(data: SupplierProfileProps): Promise<SupplierProfileEntity> {
    const doc = await this.db.create({
      ...data,
      accountId: new Types.ObjectId(data.accountId),
    });
    return SupplierProfileMapper.toDomain(doc.toObject());
  }

  async findByAccountId(accountId: string): Promise<SupplierProfileEntity | null> {
    if (!Types.ObjectId.isValid(accountId)) return null;
    const doc = await this.db.findOne({ accountId }).lean<SupplierProfileDocument>();
    return doc ? SupplierProfileMapper.toDomain(doc) : null;
  }

  async existsByAccountId(accountId: string): Promise<boolean> {
    if (!Types.ObjectId.isValid(accountId)) return false;
    return (await this.db.exists({ accountId })) !== null;
  }

  async updateByAccountId(
    accountId: string,
    data: UpdateSupplierProfileData,
  ): Promise<SupplierProfileEntity | null> {
    if (!Types.ObjectId.isValid(accountId)) return null;
    const doc = await this.db
      .findOneAndUpdate(
        { accountId },
        { $set: data },
        { new: true, runValidators: true },
      )
      .lean<SupplierProfileDocument>();
    return doc ? SupplierProfileMapper.toDomain(doc) : null;
  }

  async replaceByAccountId(
    accountId: string,
    data: SupplierProfileInput,
  ): Promise<SupplierProfileEntity | null> {
    if (!Types.ObjectId.isValid(accountId)) return null;
    const doc = await this.db
      .findOneAndUpdate(
        { accountId },
        {
          $set: { ...data, accountId: new Types.ObjectId(accountId) },
          $unset:
            data.supplierType === "company"
              ? { fullName: 1 }
              : { companyName: 1, taxId: 1, contactPerson: 1 },
        },
        { new: true, runValidators: true },
      )
      .lean<SupplierProfileDocument>();
    return doc ? SupplierProfileMapper.toDomain(doc) : null;
  }
}

export const supplierProfileRepo = new SupplierProfileRepo(supplierProfileDB);
