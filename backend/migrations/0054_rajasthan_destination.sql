-- Group Jaipur sightseeing under the Rajasthan destination while keeping tour and story IDs.
UPDATE tours
SET location = 'Rajasthan'
WHERE lower(trim(location)) = 'jaipur';

UPDATE traveller_stories
SET location = 'Rajasthan'
WHERE lower(trim(location)) = 'jaipur';

-- Update the original tour service benefit wherever it appears in the editable list.
UPDATE website_services
SET content = jsonb_set(content, '{benefits}', (
    SELECT jsonb_agg(
        CASE WHEN benefit = to_jsonb('Options for Dubai, Thailand and Jaipur'::text)
             THEN to_jsonb('Options for Dubai, Thailand and Rajasthan'::text)
             ELSE benefit END
        ORDER BY position
    )
    FROM jsonb_array_elements(content->'benefits') WITH ORDINALITY AS items(benefit, position)
))
WHERE slug = 'tours'
  AND content @> '{"benefits": ["Options for Dubai, Thailand and Jaipur"]}'::jsonb;
