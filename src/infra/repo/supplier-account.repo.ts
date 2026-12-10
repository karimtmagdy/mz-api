import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { AccountEntity } from "@/domain/entities/account.entity";
import {
  CreateSupplierAccountData,
  ISupplierAccountRepository,
} from "@/domain/interfaces/supplier-account.repository";
import { SupplierProfileEntity } from "@/domain/entities/supplier-profile.entity";
import { AccountDocument } from "@/domain/types/account.types";
import { SupplierProfileDocument } from "@/domain/types/supplier-profile.types";
import { AccountMapper } from "@/infra/mappers/account.mapper";
import { SupplierProfileMapper } from "@/infra/mappers/supplier-profile.mapper";
import { accountDB } from "@/infra/db/account.db";
import { supplierProfileDB } from "@/infra/db/supplier-profile.db";

export class SupplierAccountRepo implements ISupplierAccountRepository {
  constructor(
    private readonly accounts = accountDB,
    private readonly supplierProfiles = supplierProfileDB,
  ) {}

  async createSupplierAccount(
    data: CreateSupplierAccountData,
  ): Promise<{ account: AccountEntity; profile: SupplierProfileEntity }> {
    const session = await mongoose.startSession();

    try {
      const result = await session.withTransaction(async () => {
        const passwordHash = await bcrypt.hash(
          data.password,
          Number(process.env.ROUND_SALT || 12),
        );

        const [accountDoc] = await this.accounts.create(
          [{
            username: data.username,
            email: data.email.trim().toLowerCase(),
            passwordHash,
            type: "supplier",
          }],
          { session },
        );

        if (!accountDoc) throw new Error("Supplier account creation failed");

        const [profileDoc] = await this.supplierProfiles.create(
          [{
            ...data.profile,
            accountId: accountDoc._id,
          }],
          { session },
        );

        if (!profileDoc) throw new Error("Supplier profile creation failed");

        return {
          account: AccountMapper.toDomain(
            accountDoc.toObject() as AccountDocument,
          ),
          profile: SupplierProfileMapper.toDomain(
            profileDoc.toObject() as SupplierProfileDocument,
          ),
        };
      });

      if (!result) throw new Error("Supplier account transaction did not complete");
      return result;
    } finally {
      await session.endSession();
    }
  }
}

export const supplierAccountRepo = new SupplierAccountRepo();
