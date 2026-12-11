import { describe, expect, it } from "vitest";

import { enquirySchema } from "@/lib/enquiry-schema";

describe("enquirySchema", () => {
  const validPayload = {
    full_name: "Ramesh Kumar",
    phone: "+91 99484 22314",
    email: "",
    service: "Septic tank cleaning" as const,
    location: "Turkayamjal",
    message: "Need residential septic tank cleaning this week.",
    website: "",
  };

  it("accepts a valid enquiry with optional email omitted", () => {
    const result = enquirySchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("accepts 10-digit and leading-zero Indian mobile numbers", () => {
    expect(enquirySchema.safeParse({ ...validPayload, phone: "9948422314" }).success).toBe(true);
    expect(enquirySchema.safeParse({ ...validPayload, phone: "09948422314" }).success).toBe(true);
  });

  it("rejects invalid mobile numbers and short messages", () => {
    const badPhone = enquirySchema.safeParse({ ...validPayload, phone: "1234567890" });
    expect(badPhone.success).toBe(false);

    const shortMsg = enquirySchema.safeParse({ ...validPayload, message: "Hi" });
    expect(shortMsg.success).toBe(false);
  });
});
