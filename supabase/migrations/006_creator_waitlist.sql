-- Migration 006: Creator waitlist for onboard form
CREATE TABLE IF NOT EXISTS creator_waitlist (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name              TEXT NOT NULL,
  email             TEXT NOT NULL UNIQUE,
  instagram_handle  TEXT NOT NULL,
  youtube_channel   TEXT,
  niche             TEXT,
  status            TEXT NOT NULL DEFAULT 'pending'
                      CHECK (status IN ('pending', 'invited', 'rejected')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS creator_waitlist_email_idx ON creator_waitlist (email);

ALTER TABLE creator_waitlist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "service_all_creator_waitlist"
  ON creator_waitlist FOR ALL TO service_role USING (true) WITH CHECK (true);
