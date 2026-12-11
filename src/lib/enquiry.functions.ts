import { createServerFn } from "@tanstack/react-start";

import { enquirySchema } from "@/lib/enquiry-schema";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator(enquirySchema)
  .handler(async ({ data }) => {
    if (data.website?.trim()) return { success: true };

    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("enquiry_submissions").insert({
        full_name: data.full_name,
        phone: data.phone,
        email: data.email || null,
        service: data.service ?? null,
        location: data.location,
        message: data.message,
      });

      if (error) {
        console.error("[Enquiry] Failed to insert enquiry submission:", error.message);
        return { success: false };
      }
      return { success: true };
    } catch (error) {
      console.error("[Enquiry] Enquiry submission failed:", error);
      return { success: false };
    }
  });
