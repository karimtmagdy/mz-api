import { z } from "zod/v4";

const SupplierContact = {
  phone: z.string().trim().min(1, { error: "phone is required" }),
  email: z.email().optional(),
  address: z.string().trim().optional(),
};

export const createSupplierProfile = z.discriminatedUnion("supplierType", [
  z.object({
    supplierType: z.literal("individual"),
    fullName: z.string().trim().min(3, { error: "full name is required" }),
    ...SupplierContact,
  }),
  z.object({
    supplierType: z.literal("company"),
    companyName: z.string().trim().min(2, { error: "company name is required" }),
    taxId: z.string().trim().optional(),
    contactPerson: z.string().trim().optional(),
    ...SupplierContact,
  }),
]);

export type CreateSupplierProfileInput = z.infer<typeof createSupplierProfile>;
