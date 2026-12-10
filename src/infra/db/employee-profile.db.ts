import { Schema, model } from "mongoose";
import {
  EmployeeProfileDocument,
  EMPLOYEE_DEPARTMENTS,
  EMPLOYEE_JOBS,
  EMPLOYEE_JOB_ROLES,
  EMPLOYEE_PROFILE_TRANSITIONS,
} from "@/domain/types/employee-profile.types";
import { archiveFields } from "@/infra/db/fields/archive.field";

const EMPLOYEE_PROFILE_STATUSES = Object.keys(EMPLOYEE_PROFILE_TRANSITIONS);

const EmployeeProfileDB = new Schema<EmployeeProfileDocument>(
  {
    accountId: {
      type: Schema.Types.ObjectId,
      ref: "Account",
      required: true,
      unique: true,
      index: true,
    },
    code: { type: String, required: true, unique: true, index: true },
    department: {
      type: String,
      required: true,
      enum: { values: EMPLOYEE_DEPARTMENTS, message: "{VALUE} is not supported" },
    },
    job: {
      type: String,
      required: true,
      enum: { values: EMPLOYEE_JOBS, message: "{VALUE} is not supported" },
    },
    jobRole: {
      type: String,
      required: true,
      enum: { values: EMPLOYEE_JOB_ROLES, message: "{VALUE} is not supported" },
      index: true,
    },
    salary: { type: Number, default: 0, min: 0 },
    hiredAt: { type: Date, default: Date.now },
    leftAt: { type: Date, default: null },
    status: {
      type: String,
      required: true,
      enum: { values: EMPLOYEE_PROFILE_STATUSES, message: "{VALUE} is not supported" },
      default: "pending",
      index: true,
    },
    ...archiveFields,
  },
  { timestamps: true },
);

EmployeeProfileDB.index({ department: 1, jobRole: 1, status: 1 });

export const employeeProfileDB = model<EmployeeProfileDocument>(
  "EmployeeProfile",
  EmployeeProfileDB,
);
