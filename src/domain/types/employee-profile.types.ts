export interface EmployeeProfileFields {
  accountId: string;
  code: string;
  department: string;
  job: string;
  jobRole: string;
  salary: number;
  hiredAt: Date;
  leftAt: Date | null;
}
