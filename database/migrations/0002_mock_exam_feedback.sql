BEGIN;

CREATE TABLE IF NOT EXISTS mock_exam_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 1 AND 2000),
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS mock_exam_feedback_submitted_at_idx
  ON mock_exam_feedback (submitted_at DESC);

COMMIT;
