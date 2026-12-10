import { EmployeeProfileEntity } from "@/domain/entities/employee-profile.entity";
import { EmployeeProfileFields } from "@/domain/types/employee-profile.types";

export type CreateEmployeeProfileData = Omit<
  EmployeeProfileFields,
  "isArchived" | "archivedAt" | "leftAt"
> & {
  leftAt?: Date | null;
};

export type UpdateEmployeeProfileData = Partial<
  Omit<EmployeeProfileFields, "accountId" | "code">
>;

export interface IEmployeeProfileRepository {
  create(data: CreateEmployeeProfileData): Promise<EmployeeProfileEntity>;
  findByAccountId(accountId: string): Promise<EmployeeProfileEntity | null>;
  findByCode(code: string): Promise<EmployeeProfileEntity | null>;
  updateByAccountId(
    accountId: string,
    data: UpdateEmployeeProfileData,
  ): Promise<EmployeeProfileEntity | null>;
}
