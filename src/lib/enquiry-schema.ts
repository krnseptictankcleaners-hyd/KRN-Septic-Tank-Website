import { z } from "zod";

export const enquirySchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name must be 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid Indian mobile number.")
    .max(20, "Please enter a valid Indian mobile number.")
    .regex(/^[+\d\s()-]+$/, "Please enter a valid Indian mobile number.")
    .refine((value) => /^(?:91|0)?[6-9]\d{9}$/.test(value.replace(/\D/g, "")), {
      message: "Please enter a valid 10-digit Indian mobile number.",
    }),
  email: z
    .string()
    .trim()
    .max(254, "Email must be 254 characters or fewer.")
    .email("Please enter a valid email address.")
    .or(z.literal(""))
    .optional(),
  service: z
    .enum([
      "Septic tank cleaning",
      "Septic tank emptying",
      "Emergency septic tank cleaning",
      "Not sure yet",
    ])
    .optional(),
  location: z
    .string()
    .trim()
    .min(2, "Please enter your area or locality.")
    .max(150, "Location must be 150 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail.")
    .max(1000, "Message must be 1,000 characters or fewer."),
  website: z.string().max(200).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
