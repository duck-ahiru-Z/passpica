BEGIN;

CREATE TABLE IF NOT EXISTS mock_exam_attempts (
  anonymous_id UUID NOT NULL,
  round_id TEXT NOT NULL CHECK (round_id ~ '^round(0[1-9]|10)$'),
  version TEXT NOT NULL CHECK (version ~ '^final-[0-9]{4}-[0-9]{2}-[0-9]{2}$'),
  answers JSONB NOT NULL CHECK (jsonb_typeof(answers) = 'object'),
  total_score SMALLINT NOT NULL CHECK (total_score BETWEEN 0 AND 100),
  section_scores JSONB NOT NULL CHECK (jsonb_typeof(section_scores) = 'object'),
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT mock_exam_attempts_one_per_anonymous_round_version
    UNIQUE (anonymous_id, round_id, version)
);

CREATE INDEX IF NOT EXISTS mock_exam_attempts_round_version_score_idx
  ON mock_exam_attempts (round_id, version, total_score);

CREATE INDEX IF NOT EXISTS mock_exam_attempts_submitted_at_idx
  ON mock_exam_attempts (submitted_at);

CREATE TABLE IF NOT EXISTS mock_exam_rate_limits (
  ip_hash CHAR(64) PRIMARY KEY,
  window_started_at TIMESTAMPTZ NOT NULL,
  request_count SMALLINT NOT NULL CHECK (request_count BETWEEN 1 AND 20)
);

COMMIT;
