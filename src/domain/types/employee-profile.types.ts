import { Types } from "mongoose";

export const EMPLOYEE_DEPARTMENTS = [
  "hr",
  "engineering",
  "sales",
  "marketing",
  "finance",
  "support",
  "management",
  "operations",
  "it",
] as const;
export type EmployeeDepartment = (typeof EMPLOYEE_DEPARTMENTS)[number];

export const EMPLOYEE_JOBS = [
  "specialist",
  "coordinator",
  "director",
  "lead",
  "associate",
  "consultant",
] as const;
export type EmployeeJob = (typeof EMPLOYEE_JOBS)[number];

export const EMPLOYEE_JOB_ROLES = [
  "admin",
  "manager",
  "warehouseManager",
  "sales",
  "accountant",
] as const;
export type EmployeeJobRole = (typeof EMPLOYEE_JOB_ROLES)[number];

export const EMPLOYEE_PROFILE_TRANSITIONS = {
  pending: ["active", "terminated"],
  active: ["suspended", "inactive", "terminated"],
  suspended: ["active", "terminated"],
  inactive: ["active", "terminated"],
  terminated: ["archive"],
  banned: ["archive"],
  archive: [],
} as const;
export type EmployeeProfileStatus = keyof typeof EMPLOYEE_PROFILE_TRANSITIONS;

export interface EmployeeProfileFields {
  accountId: string;
  code: string;
  department: EmployeeDepartment;
  job: EmployeeJob;
  jobRole: EmployeeJobRole;
  salary: number;
  hiredAt: Date;
  leftAt: Date | null;
  status: EmployeeProfileStatus;
  isArchived: boolean;
  archivedAt: Date | null;
}

export interface EmployeeProfileDocument extends Omit<EmployeeProfileFields, "accountId"> {
  readonly _id: Types.ObjectId;
  accountId: Types.ObjectId;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
