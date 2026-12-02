ALTER TABLE posts ADD COLUMN lead_source TEXT;

CREATE INDEX IF NOT EXISTS idx_posts_lead_source_created
  ON posts(lead_source, created_at DESC);
