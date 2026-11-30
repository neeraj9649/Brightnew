CREATE TABLE IF NOT EXISTS traveller_stories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    location TEXT NOT NULL,
    title TEXT NOT NULL,
    thumbnail TEXT NOT NULL,
    videos TEXT[] NOT NULL DEFAULT '{}',
    description TEXT NOT NULL,
    show_on_home BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS traveller_stories_location_idx
    ON traveller_stories (lower(location), created_at DESC, id DESC);
