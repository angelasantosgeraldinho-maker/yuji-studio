CREATE TABLE public.shirt_waitlist_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  whatsapp text NOT NULL,
  preferred_style text NOT NULL,
  size text,
  consent boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.shirt_waitlist_submissions TO service_role;
ALTER TABLE public.shirt_waitlist_submissions ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.tattoo_quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  whatsapp text NOT NULL,
  tattoo_type text NOT NULL,
  idea text NOT NULL,
  body_location text NOT NULL,
  size_cm numeric NOT NULL,
  preferred_date date NOT NULL,
  preferred_period text NOT NULL,
  first_tattoo boolean NOT NULL,
  reference_paths text[] NOT NULL DEFAULT '{}',
  consent boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'novo',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.tattoo_quote_requests TO service_role;
ALTER TABLE public.tattoo_quote_requests ENABLE ROW LEVEL SECURITY;

CREATE INDEX tattoo_quote_requests_created_at_idx ON public.tattoo_quote_requests (created_at DESC);
CREATE INDEX shirt_waitlist_submissions_created_at_idx ON public.shirt_waitlist_submissions (created_at DESC);