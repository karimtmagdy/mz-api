import { EmployeeProfileEntity } from "@/domain/entities/employee-profile.entity";
import {
  EmployeeProfileDocument,
  EmployeeProfileFields,
} from "@/domain/types/employee-profile.types";

export class EmployeeProfileMapper {
  static toDomain(doc: EmployeeProfileDocument): EmployeeProfileEntity {
    const data: EmployeeProfileFields = {
      accountId: doc.accountId.toString(),
      code: doc.code,
      department: doc.department,
      job: doc.job,
      jobRole: doc.jobRole,
      salary: doc.salary,
      hiredAt: doc.hiredAt,
      leftAt: doc.leftAt ?? null,
      status: doc.status,
      isArchived: doc.isArchived,
      archivedAt: doc.archivedAt ?? null,
    };

    return new EmployeeProfileEntity({
      id: doc._id.toString(),
      data,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }
}
