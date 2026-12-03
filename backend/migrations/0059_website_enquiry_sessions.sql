-- A browser session can restore enquiry confirmations and prefills after SMS verification.
CREATE TABLE IF NOT EXISTS website_enquiry_sessions (
    token_hash TEXT PRIMARY KEY,
    phone VARCHAR(30) NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    dismissed JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_enquiries_verified_phone
    ON enquiries (phone, created_at DESC, id DESC)
    WHERE tour_notification IS NOT NULL;
