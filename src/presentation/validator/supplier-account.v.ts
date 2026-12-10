import { z } from "zod/v4";
import { createSupplierProfile } from "@/presentation/validator/supplier.v";

export const createSupplierAccount = z.object({
  username: z.string().trim().min(3).max(50),
  email: z.email().trim().toLowerCase(),
  password: z.string().min(8).max(72),
  profile: createSupplierProfile,
});

export type CreateSupplierAccountInput = z.infer<typeof createSupplierAccount>;
