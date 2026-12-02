-- Jaisalmer individual sightseeing drafts under the Rajasthan destination.
-- Sources:
-- https://www.tourism.rajasthan.gov.in/jaisalmer.html
-- https://www.tourism.rajasthan.gov.in/kuldhara.html
-- https://whc.unesco.org/en/list/0247/
-- https://www.incredibleindia.gov.in/en/rajasthan/jaisalmer/nathmal-ki-haveli
-- https://www.incredibleindia.gov.in/en/rajasthan/jaisalmer/salim-singh-ki-haveli
WITH attractions (slug, title, duration, category, summary, overview, highlights, activities, travel_info, faqs, sort_order) AS (
    VALUES
        ('jaisalmer-fort', 'Jaisalmer Fort', '2–3 hours', 'Living Fort & UNESCO Heritage',
         'Walk through the sandstone gates of Jaisalmer’s living hill fort to find Jain temples, narrow residential lanes and views over the Golden City.',
         'Jaisalmer Fort rises above the city on Trikuta Hill. Its walls surround a lived-in neighbourhood as well as historic palaces and temples. As you climb from the lower gates, the broad approaches give way to narrow lanes lined with carved façades.

Leave time for the fort palace if it is open, and treat the Jain temples as a separate visit with their own rules. Pause at a public viewpoint and keep doorways and residential passages clear.',
         ARRAY['Golden sandstone ramparts', 'Fort palace', 'Jain temple carvings', 'Living residential lanes', 'City viewpoints'],
         '[
            {"title": "Gate and lane walk", "text": "Follow the main pedestrian approach through the gates and use marked public lanes."},
            {"title": "Palace or temple visit", "text": "Allow time for separate admissions and confirm the temple visitor window before setting out."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Trikuta Hill, Jaisalmer"},
            {"label": "Suggested visit", "value": "2–3 hours"},
            {"label": "Approach", "value": "Use the main uphill gate route from the old city."},
            {"label": "Terrain", "value": "Steep stretches, uneven stone and stairs in some buildings."},
            {"label": "Admission", "value": "Plan separately for the palace and temple interiors."},
            {"label": "Visit timing", "value": "Start earlier in the day and check temple visitor hours first."}
         ]'::jsonb,
         '[
            {"question": "Can I visit the fort without buying a museum ticket?", "answer": "The public lanes are part of a living neighbourhood. Ticketed buildings and exhibits have their own admission."},
            {"question": "When should I visit the Jain temples?", "answer": "Check their visitor window before leaving. It can differ from the palace schedule."},
            {"question": "How steep is the approach?", "answer": "The route through the gates climbs steadily. Allow breaks and ask about drop-off options if anyone has difficulty walking."},
            {"question": "Can I photograph inside the temples?", "answer": "Ask staff before taking photos. Follow any restrictions on cameras, footwear and leather items."},
            {"question": "Is this one of the UNESCO Hill Forts of Rajasthan?", "answer": "Yes. Jaisalmer Fort is one of six forts included in that World Heritage property."},
            {"question": "Can I combine the fort and havelis in a morning?", "answer": "Yes, if you choose a short fort route and one haveli. Allow longer for palace and temple interiors."},
            {"question": "Do people still live in the fort?", "answer": "Yes. Use public lanes and ask before photographing residents or looking into homes."}
         ]'::jsonb, 410),
        ('patwon-ki-haveli', 'Patwon Ki Haveli', '1–1.5 hours', 'Merchant Heritage & Carved Architecture',
         'Explore a cluster of five sandstone merchant houses and look closely at their carved windows, projecting balconies and narrow old-city setting.',
         'Patwon Ki Haveli is a group of adjoining houses associated with the Patwa merchant family. From the lane, look up to see how the projecting windows cast shadows over the stonework. Their detail rewards a slower look than the narrow street first allows.

An accessible interior can add context about domestic life and trade. Confirm which house or gallery a ticket covers before entering.',
         ARRAY['Five adjoining havelis', 'Carved sandstone jharokhas', 'Merchant-house architecture', 'Old-city lanes'],
         '[
            {"title": "Façade study", "text": "Compare window shapes and carvings along the cluster from the public lane."},
            {"title": "Museum visit", "text": "Choose an open interior and follow its visitor route for a look at rooms and displays."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Patwa Haveli precinct, Jaisalmer"},
            {"label": "Suggested visit", "value": "1–1.5 hours"},
            {"label": "Approach", "value": "Walk the last stretch through narrow lanes from a suitable old-city drop-off point."},
            {"label": "Terrain", "value": "Indoor routes can include narrow stairs and thresholds."},
            {"label": "Admission", "value": "Ask which haveli or gallery your ticket covers."},
            {"label": "Photo tip", "value": "Use the public lane for façade views and ask about rules indoors."}
         ]'::jsonb,
         '[
            {"question": "Is Patwon Ki Haveli one building?", "answer": "No. It is a cluster of five adjoining havelis."},
            {"question": "Can I see the carvings without a ticket?", "answer": "The street-facing sandstone work is visible from the lane. Ask about admission for interior displays."},
            {"question": "Are Patwon Ki Haveli and Kothari’s Patwa Haveli separate stops?", "answer": "They refer to the same precinct, but individual houses or displays can have separate visitor entrances."},
            {"question": "Which part is best if I have limited time?", "answer": "Start with the exterior and choose one interior that fits your schedule."},
            {"question": "Can a taxi take me right to the door?", "answer": "The last stretch is through tight old-city lanes. Ask for the nearest workable drop-off."},
            {"question": "Is the interior suitable for visitors who avoid stairs?", "answer": "Ask about ground-floor access before buying a ticket. Upper rooms may require stairs."},
            {"question": "Can I visit Nathmal Ki Haveli afterwards?", "answer": "Yes. Both are in the old city and work well on the same walking route."}
         ]'::jsonb, 420),
        ('nathmal-ki-haveli', 'Nathmal Ki Haveli', '30–45 minutes', 'Historic Mansion & Sandstone Carving',
         'Compare the finely carved halves of a former prime minister’s residence, framed by sandstone elephants at the entrance.',
         'Nathmal Ki Haveli was built as the residence of Diwan Mohata Nathmal. A local account attributes the two sides to different craftsmen, and the façade invites you to compare patterns across the entrance.

Allow a short pause in the lane to look at balconies, window surrounds and small carved motifs. Plan around the exterior first and treat any interior access as optional.',
         ARRAY['Paired sandstone elephants', 'Carved balconies', 'Distinct façade details', 'Historic prime minister’s residence'],
         '[
            {"title": "Carving walk", "text": "Compare the two sections of the façade and look for changes in ornament."},
            {"title": "Old-city architecture route", "text": "Continue on foot to the other havelis and compare their proportions and rooflines."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Old Jaisalmer"},
            {"label": "Suggested visit", "value": "30–45 minutes"},
            {"label": "Approach", "value": "Reach it on foot through the old city’s lanes."},
            {"label": "Terrain", "value": "Narrow streets and uneven paving around the entrance."},
            {"label": "Interior access", "value": "Ask at the doorway which areas, if any, are open to visitors."},
            {"label": "Photo tip", "value": "Use a wide angle for the façade and keep pedestrian routes clear."}
         ]'::jsonb,
         '[
            {"question": "What is Nathmal Ki Haveli known for?", "answer": "Its sandstone elephants and the detailed ornament on the two halves of the façade."},
            {"question": "Can I count on going inside?", "answer": "Plan to see the exterior. Ask on arrival before entering any part of the building."},
            {"question": "Is a guide necessary?", "answer": "You can see the façade on your own. A local guide can explain the carvings and the story behind the two halves."},
            {"question": "What can I see if I only have fifteen minutes?", "answer": "Look at the entrance elephants, then compare the projecting windows on either side."},
            {"question": "Can I take photos from the lane?", "answer": "Use public space, keep the passage clear and ask before photographing people or any interior."},
            {"question": "Is this the same haveli as Patwon Ki Haveli?", "answer": "No. It is a separate old-city mansion and can be visited on the same walk."},
            {"question": "When is the façade easiest to photograph?", "answer": "Try a quieter daylight visit so you have room to stop without obstructing the lane."}
         ]'::jsonb, 430),
        ('salim-singh-ki-haveli', 'Salim Singh Ki Haveli', '30–60 minutes', 'Historic Mansion & Architectural Photography',
         'Look up at the distinctive overhanging roof and carved balconies of a historic mansion at the foot of Jaisalmer Fort.',
         'The upper storey of Salim Singh Ki Haveli spreads out over the narrower façade beneath it. Look for the bird-like forms and finely worked brackets that make this roofline stand out among the city’s merchant houses.

The exterior is the most reliable part of a short stop. If a visitor route is open, ask what it covers before paying and check whether you are comfortable with its stairs.',
         ARRAY['Overhanging upper storey', 'Carved brackets', 'Sandstone balconies', 'Fort-side location'],
         '[
            {"title": "Roofline photography", "text": "Find a public viewpoint that frames the full overhang without blocking the lane."},
            {"title": "Haveli comparison walk", "text": "Compare this building’s narrow base and upper balconies with the Patwon façades."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Below Jaisalmer Fort, Old City"},
            {"label": "Suggested visit", "value": "30–60 minutes"},
            {"label": "Approach", "value": "Walk from the lower fort area or use an old-city drop-off."},
            {"label": "Terrain", "value": "Narrow streets outside and possible steep stairs indoors."},
            {"label": "Interior access", "value": "Confirm current admission and the rooms available before paying."},
            {"label": "Photo tip", "value": "Step back only where the lane allows room for passing traffic."}
         ]'::jsonb,
         '[
            {"question": "What is distinctive about this haveli?", "answer": "Its projecting upper storey and decorative roofline are easy to recognise from the street."},
            {"question": "Does the exterior make a worthwhile stop?", "answer": "Yes. You can see the main architectural feature from public space."},
            {"question": "Can I see the upper rooms?", "answer": "Ask at the entrance. Plan around the exterior in case the upper route is closed."},
            {"question": "How long does the exterior take?", "answer": "A short stop is enough for the roofline and balconies. Add time if an interior visit is available."},
            {"question": "What footwear should I bring?", "answer": "Wear shoes with a grip if you plan to use the narrow lanes or interior stairs."},
            {"question": "Can I combine it with Jaisalmer Fort?", "answer": "Yes. It is below the fort and works as a short stop before or after the climb."},
            {"question": "Is there a separate camera fee?", "answer": "Ask at the point of entry about current permissions or charges before taking photos indoors."}
         ]'::jsonb, 440),
        ('sam-sand-dunes', 'Sam Sand Dunes', '3–5 hours plus road travel', 'Thar Desert, Sunset & Dune Activities',
         'Head west from Jaisalmer to see the Thar Desert’s dune ridges, shifting light and open horizons around Sam.',
         'At Sam, low ridges and crests reveal patterns formed by the wind. Late afternoon gives shape to the dunes as shadows lengthen. You can spend the visit walking near an agreed meeting point or book a ride with a local operator.

Clarify the route, return time and everything included before paying. Leave enough time for the road journey in both directions.',
         ARRAY['Thar Desert dune ridges', 'Sunset views', 'Wind-shaped patterns', 'Optional desert rides'],
         '[
            {"title": "Sunset dune walk", "text": "Choose a nearby ridge and agree on a return route and meeting point before walking out."},
            {"title": "Optional desert ride", "text": "If you choose a camel or vehicle ride, confirm the exact route, duration, price and suitability before booking."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Sam, west of Jaisalmer"},
            {"label": "Suggested visit", "value": "3–5 hours plus road travel"},
            {"label": "Approach", "value": "Arrange return transport from Jaisalmer to Sam."},
            {"label": "Terrain", "value": "Loose sand with little shade and exposed dune crests."},
            {"label": "Visit timing", "value": "Late afternoon for sunset, with arrival time to spare."},
            {"label": "What to bring", "value": "Water, sun protection, closed shoes and a layer for after sunset."}
         ]'::jsonb,
         '[
            {"question": "Do I need to stay overnight?", "answer": "No. A return trip from Jaisalmer works if you arrange the drive back before leaving."},
            {"question": "Can I see the dunes without booking a ride?", "answer": "Yes. A short walk from an agreed access point offers dune views."},
            {"question": "What is the difference between a camel ride and a vehicle ride?", "answer": "The routes and pace differ. Confirm actual time on the dunes and choose the option your group is comfortable with."},
            {"question": "Are rides suitable for young children or people who avoid jolts?", "answer": "Ask the operator about age, seating and route restrictions. Choose a short walk or viewpoint if a ride is unsuitable."},
            {"question": "What happens if there is a dust storm?", "answer": "Follow local advice and agree on cancellation or rescheduling terms with the operator before you pay."},
            {"question": "Can I rely on finding a car back after sunset?", "answer": "Arrange your return in advance, including a meeting point and departure time."},
            {"question": "Is dinner or a folk show part of every dune visit?", "answer": "No. Sometimes operators offer those separately. Ask for a written breakdown of the booking."}
         ]'::jsonb, 450),
        ('kuldhara-village', 'Kuldhara Village', '1–1.5 hours on site', 'Desert Heritage & Archaeology',
         'Walk the lanes of a former Paliwal settlement to see how stone homes and courtyards were laid out in the Thar Desert.',
         'Low walls and house foundations trace the outline of a once-inhabited village. From the marked paths, you can see how rooms were grouped around courts and how lanes connected different parts of the settlement.

Stories about the departure of its residents are part of local folklore. The visible remains offer a more direct way to understand how the village was built and lived in.',
         ARRAY['Paliwal village remains', 'Stone house plans', 'Desert lanes', 'Protected heritage site'],
         '[
            {"title": "Ruins circuit", "text": "Follow designated routes and look for courtyards and foundations from stable ground."},
            {"title": "Architecture photography", "text": "Frame the low stone walls against the open landscape from the visitor path."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "West of Jaisalmer, Thar Desert"},
            {"label": "Suggested visit", "value": "1–1.5 hours on site"},
            {"label": "Approach", "value": "Arrange a taxi from Jaisalmer with a return or onward stop."},
            {"label": "Terrain", "value": "Exposed paths, loose stones and little shade."},
            {"label": "Admission", "value": "Check current entry and last admission before leaving the city."},
            {"label": "What to bring", "value": "Water, sun protection and closed shoes for uneven ground."}
         ]'::jsonb,
         '[
            {"question": "Is Kuldhara really haunted?", "answer": "The haunting story is folklore. Visit for the protected ruins and the history of desert settlement."},
            {"question": "Can I combine Kuldhara and Sam on the same day?", "answer": "Yes. Visit Kuldhara in daylight, then continue toward Sam with time to reach the dunes before sunset."},
            {"question": "Can I climb the remaining walls?", "answer": "Stay on permitted paths and keep off the ruins to protect the stonework and avoid unstable surfaces."},
            {"question": "Is there enough shade for a midday visit?", "answer": "Shade is limited. A cooler part of the day is more comfortable."},
            {"question": "How much time do I need for the village?", "answer": "Allow about an hour for the main route and longer if you want a slower walk or photographs."},
            {"question": "Can I get a return taxi at the site?", "answer": "Arrange a waiting vehicle or onward transfer from Jaisalmer before setting out."},
            {"question": "Is this suitable for a stroller?", "answer": "Uneven ground can make it difficult. Ask about the condition of the main path before taking one."}
         ]'::jsonb, 460)
)
INSERT INTO tours (
    slug, title, headline, card_image, location, package_type, duration, activity_type,
    overview, highlights, presentation, faqs, is_featured, is_published, sort_order
)
SELECT
    attraction.slug, attraction.title, attraction.title, '', 'Rajasthan', 'individual',
    attraction.duration, attraction.category, attraction.overview, attraction.highlights,
    jsonb_build_object(
        'summary', attraction.summary,
        'activities', attraction.activities,
        'travel_info', attraction.travel_info
    ),
    attraction.faqs, FALSE, FALSE, attraction.sort_order
FROM attractions AS attraction
WHERE NOT EXISTS (
    SELECT 1
    FROM tours AS existing
    WHERE lower(btrim(existing.location)) = 'rajasthan'
      AND regexp_replace(lower(existing.title), '[^a-z0-9]+', '', 'g') =
          regexp_replace(lower(attraction.title), '[^a-z0-9]+', '', 'g')
)
ON CONFLICT (slug) DO NOTHING;
