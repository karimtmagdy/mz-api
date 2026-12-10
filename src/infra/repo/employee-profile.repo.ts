import { Model, Types } from "mongoose";
import { EmployeeProfileEntity } from "@/domain/entities/employee-profile.entity";
import {
  CreateEmployeeProfileData,
  IEmployeeProfileRepository,
  UpdateEmployeeProfileData,
} from "@/domain/interfaces/employee-profile.repository";
import { EmployeeProfileDocument } from "@/domain/types/employee-profile.types";
import { EmployeeProfileMapper } from "@/infra/mappers/employee-profile.mapper";
import { employeeProfileDB } from "@/infra/db/employee-profile.db";

export class EmployeeProfileRepo implements IEmployeeProfileRepository {
  constructor(private readonly db: Model<EmployeeProfileDocument>) {}

  async create(data: CreateEmployeeProfileData): Promise<EmployeeProfileEntity> {
    const doc = await this.db.create({
      ...data,
      accountId: new Types.ObjectId(data.accountId),
    });
    return EmployeeProfileMapper.toDomain(doc.toObject());
  }

  async findByAccountId(accountId: string): Promise<EmployeeProfileEntity | null> {
    if (!Types.ObjectId.isValid(accountId)) return null;
    const doc = await this.db.findOne({ accountId }).lean<EmployeeProfileDocument>();
    return doc ? EmployeeProfileMapper.toDomain(doc) : null;
  }

  async findByCode(code: string): Promise<EmployeeProfileEntity | null> {
    const doc = await this.db.findOne({ code }).lean<EmployeeProfileDocument>();
    return doc ? EmployeeProfileMapper.toDomain(doc) : null;
  }

  async updateByAccountId(
    accountId: string,
    data: UpdateEmployeeProfileData,
  ): Promise<EmployeeProfileEntity | null> {
    if (!Types.ObjectId.isValid(accountId)) return null;
    const doc = await this.db
      .findOneAndUpdate(
        { accountId },
        { $set: data },
        { new: true, runValidators: true },
      )
      .lean<EmployeeProfileDocument>();
    return doc ? EmployeeProfileMapper.toDomain(doc) : null;
  }
}

export const employeeProfileRepo = new EmployeeProfileRepo(employeeProfileDB);
