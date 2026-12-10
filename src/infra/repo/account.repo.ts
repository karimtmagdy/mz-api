import bcrypt from "bcryptjs";
import { Model, Types } from "mongoose";
import { AccountEntity } from "@/domain/entities/account.entity";
import {
  IAccountRepository,
  ICreateAccountData,
} from "@/domain/interfaces/account.repository";
import { AccountDocument, AccountStatus, AccountType } from "@/domain/types/account.types";
import { AccountMapper } from "@/infra/mappers/account.mapper";
import { accountDB } from "@/infra/db/account.db";

const saltRounds = (): number => Number(process.env.ROUND_SALT || 12);

export class AccountRepo implements IAccountRepository {
  constructor(private readonly db: Model<AccountDocument>) {}

  async create(data: ICreateAccountData): Promise<AccountEntity> {
    const passwordHash = await bcrypt.hash(data.password, saltRounds());
    const doc = await this.db.create({
      username: data.username,
      email: data.email.trim().toLowerCase(),
      passwordHash,
      type: data.type,
    });
    const saved = await this.db
      .findById(doc._id)
      .select("+passwordHash")
      .lean<AccountDocument>();
    if (!saved) throw new Error("Account was created but could not be loaded");
    return AccountMapper.toDomain(saved);
  }

  async findById(id: string): Promise<AccountEntity | null> {
    if (!Types.ObjectId.isValid(id)) return null;
    const doc = await this.db
      .findById(id)
      .select("+passwordHash")
      .lean<AccountDocument>();
    return doc ? AccountMapper.toDomain(doc) : null;
  }

  async findByEmail(email: string): Promise<AccountEntity | null> {
    const doc = await this.db
      .findOne({ email: email.trim().toLowerCase() })
      .select("+passwordHash")
      .lean<AccountDocument>();
    return doc ? AccountMapper.toDomain(doc) : null;
  }

  async verifyPassword(email: string, candidate: string): Promise<boolean> {
    const doc = await this.db
      .findOne({ email: email.trim().toLowerCase() })
      .select("+passwordHash")
      .lean<AccountDocument>();
    if (!doc?.passwordHash) return false;
    return bcrypt.compare(candidate, doc.passwordHash);
  }

  async updateStatus(id: string, status: AccountStatus): Promise<AccountEntity | null> {
    if (!Types.ObjectId.isValid(id)) return null;
    const doc = await this.db
      .findByIdAndUpdate(id, { $set: { status } }, { new: true, runValidators: true })
      .select("+passwordHash")
      .lean<AccountDocument>();
    return doc ? AccountMapper.toDomain(doc) : null;
  }

  async existsByType(id: string, type: AccountType): Promise<boolean> {
    if (!Types.ObjectId.isValid(id)) return false;
    return (await this.db.exists({ _id: id, type })) !== null;
  }
}

export const accountRepo = new AccountRepo(accountDB);
