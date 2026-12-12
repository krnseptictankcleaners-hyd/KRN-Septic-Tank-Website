import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildWhatsappBookingHref, business } from "@/lib/site-content";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";

type EnquiryFieldErrors = Partial<Record<keyof EnquiryInput, string>>;

const ENQUIRY_FIELDS: Record<keyof EnquiryInput, true> = {
  full_name: true,
  phone: true,
  email: true,
  service: true,
  location: true,
  message: true,
  website: true,
};

function isEnquiryField(value: unknown): value is keyof EnquiryInput {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(ENQUIRY_FIELDS, value);
}

export function EnquiryForm({
  defaultService = "Not sure yet",
}: {
  defaultService?: EnquiryInput["service"] | undefined;
}) {
  const saveEnquiry = useServerFn(submitEnquiry);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappBookingUrl, setWhatsappBookingUrl] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<EnquiryFieldErrors>({});

  function buildCustomerBookingUrl(data: EnquiryInput): string {
    const lines = [
      "Hi KRN Septic Tank Cleaning Services, I would like to book a cleaning service:",
      `Name: ${data.full_name}`,
      `Phone: ${data.phone}`,
      `Area / Colony: ${data.location}`,
      `Service Needed: ${data.service}`,
      ...(data.email ? [`Email: ${data.email}`] : []),
      `Details: ${data.message}`,
    ];
    return buildWhatsappBookingHref(lines.join("\n"));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(false);
    setSubmitError(false);
    const form = event.currentTarget;
    const input = Object.fromEntries(new FormData(form));
    const parsed = enquirySchema.safeParse(input);

    if (!parsed.success) {
      const nextErrors: EnquiryFieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (isEnquiryField(key) && nextErrors[key] === undefined) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    const nextWhatsappUrl = buildCustomerBookingUrl(parsed.data);
    setWhatsappBookingUrl(nextWhatsappUrl);

    // Open WhatsApp synchronously within user gesture so mobile browsers do not block popup
    if (typeof window !== "undefined") {
      window.open(nextWhatsappUrl, "_blank", "noopener,noreferrer");
    }

    setIsSubmitting(true);
    try {
      await saveEnquiry({ data: parsed.data });
    } catch {
      // Allow WhatsApp booking confirmation even if backend storage is offline
    } finally {
      form.reset();
      setSubmitted(true);
      setIsSubmitting(false);
    }
  }

  return (
    <div className="enquiry-form-wrap">
      {submitted ? (
        <div className="enquiry-success" role="status" aria-live="polite">
          <CheckCircle2 aria-hidden="true" />
          <h2>Booking details ready on WhatsApp</h2>
          <p>
            Your filled service details have been prepared for WhatsApp. Tap below if WhatsApp did
            not open automatically, or call us anytime.
          </p>
          <div className="enquiry-success__actions">
            <Button asChild variant="default" size="sm" className="contact-whatsapp-btn">
              <a
                href={whatsappBookingUrl ?? business.whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle aria-hidden="true" /> Open WhatsApp Booking
              </a>
            </Button>
            <Button asChild variant="secondary" size="sm">
              <a href={business.phoneHref}>Call {business.phoneDisplay}</a>
            </Button>
          </div>
        </div>
      ) : (
        <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
          <div className="enquiry-form__heading">
            <span className="eyebrow">Book a Cleaning</span>
            <h2>Tell us what you need</h2>
            <p>Share your area and details below. Our team will get back to you soon.</p>
          </div>

          {submitError ? (
            <p className="form-alert" role="alert">
              Sorry, we could not send your request right now. Please call or WhatsApp{" "}
              {business.phoneDisplay}.
            </p>
          ) : null}

          <div className="enquiry-form__grid">
            <div className="form-field">
              <Label htmlFor="enquiry-full-name">Full name *</Label>
              <Input
                id="enquiry-full-name"
                name="full_name"
                autoComplete="name"
                maxLength={100}
                aria-invalid={Boolean(fieldErrors.full_name)}
                aria-describedby={fieldErrors.full_name ? "enquiry-full-name-error" : undefined}
                required
              />
              {fieldErrors.full_name ? (
                <span id="enquiry-full-name-error" className="form-field__error">
                  {fieldErrors.full_name}
                </span>
              ) : null}
            </div>

            <div className="form-field">
              <Label htmlFor="enquiry-phone">Phone number *</Label>
              <Input
                id="enquiry-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={20}
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={fieldErrors.phone ? "enquiry-phone-error" : undefined}
                required
              />
              {fieldErrors.phone ? (
                <span id="enquiry-phone-error" className="form-field__error">
                  {fieldErrors.phone}
                </span>
              ) : null}
            </div>

            <div className="form-field">
              <Label htmlFor="enquiry-location">Your area or colony *</Label>
              <Input
                id="enquiry-location"
                name="location"
                autoComplete="address-level2"
                maxLength={150}
                aria-invalid={Boolean(fieldErrors.location)}
                aria-describedby={fieldErrors.location ? "enquiry-location-error" : undefined}
                required
              />
              {fieldErrors.location ? (
                <span id="enquiry-location-error" className="form-field__error">
                  {fieldErrors.location}
                </span>
              ) : null}
            </div>

            <div className="form-field">
              <Label htmlFor="enquiry-service">Service needed</Label>
              <select
                id="enquiry-service"
                name="service"
                className="form-select"
                key={defaultService}
                defaultValue={defaultService}
              >
                <option>Septic tank cleaning</option>
                <option>Septic tank emptying</option>
                <option>Emergency septic tank cleaning</option>
                <option>Not sure yet</option>
              </select>
            </div>

            <div className="form-field form-field--wide">
              <Label htmlFor="enquiry-email">Email address (optional)</Label>
              <Input
                id="enquiry-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "enquiry-email-error" : undefined}
              />
              {fieldErrors.email ? (
                <span id="enquiry-email-error" className="form-field__error">
                  {fieldErrors.email}
                </span>
              ) : null}
            </div>

            <div className="form-field form-field--wide">
              <Label htmlFor="enquiry-message">How can we help? *</Label>
              <Textarea
                id="enquiry-message"
                name="message"
                rows={4}
                minLength={10}
                maxLength={1000}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? "enquiry-message-error" : undefined}
                required
              />
              {fieldErrors.message ? (
                <span id="enquiry-message-error" className="form-field__error">
                  {fieldErrors.message}
                </span>
              ) : null}
            </div>
          </div>

          <div className="enquiry-form__honeypot" aria-hidden="true">
            <label htmlFor="enquiry-website">Website</label>
            <input id="enquiry-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="enquiry-form__submit-row">
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="contact-whatsapp-btn"
            >
              <MessageCircle aria-hidden="true" />
              {isSubmitting ? "Opening WhatsApp…" : "Book now"}
              <ArrowRight aria-hidden="true" />
            </Button>
            <p>Fields with * are required.</p>
          </div>
        </form>
      )}
    </div>
  );
}
