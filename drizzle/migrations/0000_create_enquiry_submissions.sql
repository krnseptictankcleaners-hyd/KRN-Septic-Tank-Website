CREATE TABLE public.enquiry_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  email text,
  service text,
  location text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.enquiry_submissions TO service_role;
ALTER TABLE public.enquiry_submissions ENABLE ROW LEVEL SECURITY;