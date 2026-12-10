import { describe, expect, it } from "vitest";
import { createSupplierProfile } from "@/presentation/validator/supplier.v";

describe("createSupplierProfile", () => {
  it("accepts an individual supplier profile", () => {
    const result = createSupplierProfile.safeParse({
      supplierType: "individual",
      fullName: "Ahmed Ali",
      phone: "01000000000",
    });

    expect(result.success).toBe(true);
  });

  it("accepts a company supplier profile", () => {
    const result = createSupplierProfile.safeParse({
      supplierType: "company",
      companyName: "Mini Zone Trading",
      phone: "01000000000",
      taxId: "123456",
    });

    expect(result.success).toBe(true);
  });

  it("rejects an individual profile without fullName", () => {
    const result = createSupplierProfile.safeParse({
      supplierType: "individual",
      phone: "01000000000",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a company profile without companyName", () => {
    const result = createSupplierProfile.safeParse({
      supplierType: "company",
      phone: "01000000000",
    });

    expect(result.success).toBe(false);
  });

  it("rejects an unsupported supplier type", () => {
    const result = createSupplierProfile.safeParse({
      supplierType: "organization",
      companyName: "Mini Zone Trading",
      phone: "01000000000",
    });

    expect(result.success).toBe(false);
  });
});
