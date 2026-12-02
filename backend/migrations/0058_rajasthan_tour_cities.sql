-- Keep the destination used by website filters separate from the tour's city.
ALTER TABLE tours ADD COLUMN IF NOT EXISTS city VARCHAR(120) NOT NULL DEFAULT '';

-- Older entries may use a city as their destination.
UPDATE tours
SET city = initcap(trim(location)), location = 'Rajasthan'
WHERE city = '' AND lower(trim(location)) IN ('jaipur', 'jaisalmer', 'jodhpur', 'udaipur');

-- Assign cities to the known sightseeing listings, leaving other Rajasthan packages editable.
WITH sightseeing (slug, city) AS (
    VALUES
        ('hawa-mahal', 'Jaipur'),
        ('patrika-gate', 'Jaipur'),
        ('city-palace-jaipur', 'Jaipur'),
        ('jantar-mantar-jaipur', 'Jaipur'),
        ('jal-mahal', 'Jaipur'),
        ('albert-hall-museum', 'Jaipur'),
        ('nahargarh-fort', 'Jaipur'),
        ('jaigarh-fort', 'Jaipur'),
        ('galtaji-temple', 'Jaipur'),
        ('birla-mandir-jaipur', 'Jaipur'),
        ('govind-dev-ji-temple', 'Jaipur'),
        ('moti-dungri-ganesh-temple', 'Jaipur'),
        ('royal-gaitor', 'Jaipur'),
        ('sisodia-rani-garden', 'Jaipur'),
        ('vidyadhar-garden', 'Jaipur'),
        ('central-park-jaipur', 'Jaipur'),
        ('ram-niwas-garden', 'Jaipur'),
        ('isarlat-sargasuli', 'Jaipur'),
        ('johari-bazaar', 'Jaipur'),
        ('bapu-bazaar', 'Jaipur'),
        ('tripolia-bazaar', 'Jaipur'),
        ('museum-of-legacies-jaipur', 'Jaipur'),
        ('amrapali-museum-jaipur', 'Jaipur'),
        ('gyan-museum-jaipur', 'Jaipur'),
        ('raj-mandir-cinema', 'Jaipur'),
        ('jhalana-leopard-safari', 'Jaipur'),
        ('kishan-bagh-jaipur', 'Jaipur'),
        ('kanak-vrindavan-garden', 'Jaipur'),
        ('panna-meena-ka-kund', 'Jaipur'),
        ('anokhi-museum-of-hand-printing', 'Jaipur'),
        ('jagat-shiromani-temple', 'Jaipur'),
        ('jawahar-kala-kendra', 'Jaipur'),
        ('nahargarh-biological-park', 'Jaipur'),
        ('maharani-ki-chhatri', 'Jaipur'),
        ('amar-jawan-jyoti-jaipur', 'Jaipur'),
        ('jaipur-wax-museum', 'Jaipur'),
        ('amer-fort', 'Jaipur'),
        ('amber-fort', 'Jaipur'),
        ('aamer-fort', 'Jaipur'),
        ('amer-palace', 'Jaipur'),
        ('amber-palace', 'Jaipur'),
        ('jaisalmer-fort', 'Jaisalmer'),
        ('patwon-ki-haveli', 'Jaisalmer'),
        ('nathmal-ki-haveli', 'Jaisalmer'),
        ('salim-singh-ki-haveli', 'Jaisalmer'),
        ('sam-sand-dunes', 'Jaisalmer'),
        ('kuldhara-village', 'Jaisalmer'),
        ('mehrangarh-fort', 'Jodhpur'),
        ('jaswant-thada', 'Jodhpur'),
        ('rao-jodha-desert-rock-park', 'Jodhpur'),
        ('umaid-bhawan-palace-museum', 'Jodhpur'),
        ('ghanta-ghar-and-sardar-market', 'Jodhpur'),
        ('toorji-ka-jhalra', 'Jodhpur'),
        ('city-palace-udaipur', 'Udaipur'),
        ('lake-pichola', 'Udaipur'),
        ('ambrai-ghat', 'Udaipur'),
        ('bagore-ki-haveli', 'Udaipur'),
        ('jagdish-temple-udaipur', 'Udaipur'),
        ('gangaur-ghat', 'Udaipur')
)
UPDATE tours AS t
SET city = sightseeing.city
FROM sightseeing
WHERE t.slug = sightseeing.slug AND lower(trim(t.location)) = 'rajasthan' AND t.city = '';

-- The existing Amer listing may use a custom slug.
UPDATE tours
SET city = 'Jaipur'
WHERE lower(trim(location)) = 'rajasthan' AND city = ''
  AND lower(trim(title)) IN ('amer fort', 'amber fort', 'aamer fort', 'amer palace', 'amber palace');
