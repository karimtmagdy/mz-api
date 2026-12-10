import { AggregateRoot } from "@/domain/shared/aggregate-root";
import {
  EmployeeProfileFields,
  EmployeeProfileStatus,
  EMPLOYEE_PROFILE_TRANSITIONS,
} from "@/domain/types/employee-profile.types";

export class EmployeeProfileEntity extends AggregateRoot<
  EmployeeProfileStatus,
  typeof EMPLOYEE_PROFILE_TRANSITIONS
> {
  public readonly accountId: string;
  public readonly code: string;
  public department: EmployeeProfileFields["department"];
  public job: EmployeeProfileFields["job"];
  public jobRole: EmployeeProfileFields["jobRole"];
  public salary: number;
  public hiredAt: Date;
  public leftAt: Date | null;

  constructor(params: {
    id: string;
    data: EmployeeProfileFields;
    createdAt: Date;
    updatedAt: Date;
  }) {
    super({
      id: params.id,
      status: params.data.status,
      transitions: EMPLOYEE_PROFILE_TRANSITIONS,
      createdAt: params.createdAt,
      updatedAt: params.updatedAt,
      isArchived: params.data.isArchived,
      archivedAt: params.data.archivedAt,
    });

    this.accountId = params.data.accountId;
    this.code = params.data.code;
    this.department = params.data.department;
    this.job = params.data.job;
    this.jobRole = params.data.jobRole;
    this.salary = params.data.salary;
    this.hiredAt = params.data.hiredAt;
    this.leftAt = params.data.leftAt;
  }
}
