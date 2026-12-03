ALTER TABLE posts ADD COLUMN lead_status TEXT NOT NULL DEFAULT 'new';

CREATE INDEX IF NOT EXISTS idx_posts_lead_status_created
  ON posts(lead_status, created_at DESC);
