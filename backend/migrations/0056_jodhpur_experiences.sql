-- Jodhpur individual sightseeing drafts under the Rajasthan destination.
-- Sources:
-- https://www.tourism.rajasthan.gov.in/jodhpur.html
-- https://www.mehrangarh.org/explore/museum-trails/
-- https://www.mehrangarh.org/visit/rao-jodha-desert-rock-park/
-- https://www.incredibleindia.gov.in/en/rajasthan/jodhpur/toorji-ka-jhalra
WITH attractions (slug, title, duration, category, summary, overview, highlights, activities, travel_info, faqs, sort_order) AS (
    VALUES
        ('mehrangarh-fort', 'Mehrangarh Fort', '2–3 hours', 'Fort, Museum & Marwar Heritage',
         'Walk through Mehrangarh’s fortified gates to palace courtyards, museum rooms and ramparts overlooking Jodhpur’s blue-painted old city.',
         'Mehrangarh stands on a steep ridge above Jodhpur. The rising gate approach shows the scale of the defences before the route opens into courtyards and palace rooms. Displays of palanquins, textiles and other court objects put daily life and ceremony in context.

Leave time for the ramparts and views over the city. Choose an audio guide or a museum guide if you want more time with particular galleries.',
         ARRAY['Hilltop gateways', 'Palace courtyards', 'Museum collections', 'Blue City panorama'],
         '[
            {"title": "Museum trail", "text": "Use the museum route to see the palace rooms and court collections."},
            {"title": "Rampart walk", "text": "Follow the permitted rampart route and pause at protected city viewpoints."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Hill above Jodhpur’s old city"},
            {"label": "Suggested visit", "value": "2–3 hours"},
            {"label": "Approach", "value": "Use the main visitor entrance near Jai Pol."},
            {"label": "Terrain", "value": "Expect slopes and steps. Ask the trust about lift access and which sections it serves."},
            {"label": "Admission", "value": "Check current museum tickets and separate admission for partner sites."},
            {"label": "Guide options", "value": "Ask the museum about audio guides and available languages."}
         ]'::jsonb,
         '[
            {"question": "Can I buy a ticket in advance?", "answer": "The Mehrangarh Museum Trust offers online booking. Check accepted ID and ticket terms before paying."},
            {"question": "Does the fort ticket include Jaswant Thada?", "answer": "The trust lists its own ticket for Jaswant Thada. Check the inclusions of any combined booking."},
            {"question": "Can I get to the galleries without walking up every slope?", "answer": "Ask at the entrance about the lift and its stops. Some gallery or rampart sections can still involve steps."},
            {"question": "Where can I see the Blue City?", "answer": "Use an open, designated viewpoint along the rampart route for a view over the old city."},
            {"question": "Is an audio guide included?", "answer": "Check your ticket and ask at the audio-guide counter. Inclusions and equipment availability can vary."},
            {"question": "Can I take a large camera inside?", "answer": "Check the trust’s current photography policy and ask about equipment restrictions."},
            {"question": "How much time should I allow for the fort and museum?", "answer": "Allow two to three hours for the fort and main galleries, plus separate time for nearby attractions."}
         ]'::jsonb, 470),
        ('jaswant-thada', 'Jaswant Thada', '45–75 minutes', 'Royal Memorial & Marble Architecture',
         'Visit a white marble memorial near Mehrangarh and see its carved screens and pavilions set against the surrounding hills.',
         'Jaswant Thada commemorates Maharaja Jaswant Singh II. Its pale marble stands out against the rocky landscape, and the memorial grounds offer different angles on the main pavilion and smaller cenotaphs.

A short circuit takes in the architecture and views towards Mehrangarh. Keep longer for the grounds if you prefer a quieter pace after the fort.',
         ARRAY['White marble cenotaph', 'Carved screens', 'Royal memorial grounds', 'Mehrangarh views'],
         '[
            {"title": "Memorial circuit", "text": "Walk the permitted grounds and look closely at the marble screens."},
            {"title": "Viewpoint photography", "text": "Frame the white pavilions against the hills or look back toward Mehrangarh."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Near Mehrangarh Fort, Jodhpur"},
            {"label": "Suggested visit", "value": "45–75 minutes"},
            {"label": "Approach", "value": "Arrange a drop-off near the memorial or check the walk from the fort entrance."},
            {"label": "Terrain", "value": "Outdoor paths and steps around the raised memorial."},
            {"label": "Admission", "value": "Check the separate memorial ticket and last entry before visiting."},
            {"label": "Visit timing", "value": "Allow a quieter daylight stop for the marble details and fort views."}
         ]'::jsonb,
         '[
            {"question": "Is Jaswant Thada inside Mehrangarh Fort?", "answer": "It is a separate site near the fort and has its own visitor entrance."},
            {"question": "Should I book separate admission?", "answer": "The trust lists a separate ticket for the memorial. Check any package’s inclusions."},
            {"question": "Can I visit both sites in half a day?", "answer": "Yes, if you allow the largest share of the time for the fort and budget for the transfer."},
            {"question": "What is the memorial dedicated to?", "answer": "It commemorates Maharaja Jaswant Singh II and stands within Jodhpur’s royal funerary grounds."},
            {"question": "Can I see Mehrangarh from here?", "answer": "Yes. Look for open views of the fort from designated areas around the memorial."},
            {"question": "Is the approach suitable for limited mobility?", "answer": "The grounds include steps and slopes. Ask staff about the easiest route before your visit."},
            {"question": "Do I need a guide?", "answer": "You can see the architecture and grounds independently. A guide can add context about Marwar’s rulers and memorial customs."}
         ]'::jsonb, 480),
        ('rao-jodha-desert-rock-park', 'Rao Jodha Desert Rock Park', '1.5–2.5 hours', 'Dryland Ecology & Nature Trails',
         'Walk through restored rocky terrain and discover the native plants and watercourses around Mehrangarh Fort.',
         'The park was created to restore native vegetation to land around the fort. Trails cross rocky slopes and old drainage channels, and the plants show how dryland species survive in shallow soil and exposed conditions.

Start at the visitor centre and choose a trail according to the heat, footing and time available. A naturalist can explain details that are easy to miss on a self-guided walk.',
         ARRAY['Native dryland plants', 'Rocky trails', 'Restored landscape', 'Mehrangarh views'],
         '[
            {"title": "Marked nature walk", "text": "Ask the visitor centre for a route suited to your walking pace and available time."},
            {"title": "Naturalist walk", "text": "Check whether a naturalist is available to explain the park’s plants, rocks and water systems."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Rocky slopes beside Mehrangarh, Jodhpur"},
            {"label": "Suggested visit", "value": "1.5–2.5 hours"},
            {"label": "Approach", "value": "Start at the visitors’ centre near the main fort approach."},
            {"label": "Terrain", "value": "Uneven exposed rock, inclines and occasional loose footing."},
            {"label": "Admission", "value": "Check park entry separately from the fort museum."},
            {"label": "What to bring", "value": "Grippy shoes, drinking water and sun protection."}
         ]'::jsonb,
         '[
            {"question": "Do I need a guide?", "answer": "You can choose a marked route independently, or ask about a naturalist-led walk."},
            {"question": "Can I cover the park in an hour?", "answer": "Ask for a short route. Longer trails or frequent photography stops need more time."},
            {"question": "Is the trail shaded?", "answer": "Much of the terrain is exposed. Plan a cooler time of day and bring water."},
            {"question": "Is this a good alternative for anyone who avoids uneven terrain?", "answer": "Ask staff about the gentlest available route. A full circuit can include rock and slopes."},
            {"question": "Can I visit after Mehrangarh?", "answer": "Yes. They are neighbours, but check or book separately and allow for the park’s last entry."},
            {"question": "Does the park have the same hours all year?", "answer": "The trust publishes seasonal hours. Check the schedule for your dates."},
            {"question": "Will I see flowers or wildlife?", "answer": "Plants and animal activity vary with weather and season. Choose the walk for the landscape itself."}
         ]'::jsonb, 490),
        ('umaid-bhawan-palace-museum', 'Umaid Bhawan Palace Museum', '1–1.5 hours', 'Palace Museum & Royal History',
         'Visit the public museum wing of Umaid Bhawan Palace to see objects and photographs connected to Jodhpur’s royal family.',
         'Umaid Bhawan Palace sits on Chittar Hill. Its domed silhouette and sandstone exterior give a sense of the scale of the building, while the museum presents a smaller circuit through objects and images from its history.

Plan the visit around the museum entrance and public viewing areas. The building’s private and separately operated sections follow their own access arrangements.',
         ARRAY['Domed palace exterior', 'Royal photographs and objects', 'Public museum wing', 'Chittar Hill setting'],
         '[
            {"title": "Museum gallery visit", "text": "Follow the public displays to trace the palace’s construction and royal history."},
            {"title": "Architecture viewing", "text": "View the palace exterior from the designated public areas near the museum."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Chittar Hill, Jodhpur"},
            {"label": "Suggested visit", "value": "1–1.5 hours"},
            {"label": "Approach", "value": "Use a road transfer and ask the driver for the public museum entrance."},
            {"label": "Terrain", "value": "Follow the museum route and ask about step-free access at the gate."},
            {"label": "Admission", "value": "Check the current museum price and last admission."},
            {"label": "Visitor scope", "value": "Public museum wing and designated exterior viewing areas."}
         ]'::jsonb,
         '[
            {"question": "Does a museum ticket let me explore the entire palace?", "answer": "It covers the public museum route. The palace’s other sections have separate access arrangements."},
            {"question": "Do I need to book a room or restaurant to visit?", "answer": "The public museum has its own visitor entry. Check its current access and admission."},
            {"question": "How much time should I plan?", "answer": "About an hour suits the galleries. Allow time for the approach and exterior views."},
            {"question": "Can I walk there from the clock tower?", "answer": "It is a separate stop on Chittar Hill. A road transfer is usually easier."},
            {"question": "May I take photos in the museum?", "answer": "Check signs or ask staff when you enter, especially for interior photos and video."},
            {"question": "Are the museum and Mehrangarh on one ticket?", "answer": "Plan for separate admission unless a package explicitly includes both."},
            {"question": "Is it worth visiting if I have already seen Mehrangarh?", "answer": "Yes if you want a different period of royal history and a more compact museum visit."}
         ]'::jsonb, 500),
        ('ghanta-ghar-and-sardar-market', 'Ghanta Ghar and Sardar Market', '1–2 hours', 'Old City Market, Crafts & Local Food',
         'Browse Jodhpur’s old-city market around its clock tower for spices, textiles and a look at the daily life of the trading lanes.',
         'Ghanta Ghar anchors the market square, with stalls radiating into the surrounding lanes. Colourful shopfronts and produce stalls give the area its character, while the tower provides an easy landmark for finding your way back.

Allow time to compare a few shops and taste a local snack. Expect a working market, with pedestrians and vehicles sharing some approaches.',
         ARRAY['Clock tower landmark', 'Spice shops', 'Textile stalls', 'Old-city trading lanes'],
         '[
            {"title": "Market browsing", "text": "Compare spice blends, fabrics and locally sold crafts before choosing what to buy."},
            {"title": "Local snack stop", "text": "Try a freshly prepared snack at a busy stall and confirm any dietary needs."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Clock Tower precinct, Jodhpur"},
            {"label": "Suggested visit", "value": "1–2 hours"},
            {"label": "Approach", "value": "Use a nearby old-city drop-off and continue on foot."},
            {"label": "Terrain", "value": "Crowded lanes, uneven paving and occasional vehicle traffic."},
            {"label": "Shopping tip", "value": "Agree on prices and ask about weight or fabric composition."},
            {"label": "Visit timing", "value": "Choose daylight for shopping and a quieter visit if you prefer fewer crowds."}
         ]'::jsonb,
         '[
            {"question": "Is the clock tower the same stop as Sardar Market?", "answer": "The tower stands at the market precinct and is its best-known landmark."},
            {"question": "Can I climb the tower?", "answer": "Treat it as an exterior landmark and check locally before planning any interior access."},
            {"question": "Is bargaining expected?", "answer": "Ask the price first and negotiate politely where prices are flexible."},
            {"question": "Can I buy sealed spices to take home?", "answer": "Ask for labelled, sealed packets and check your destination’s food import rules."},
            {"question": "Do stalls take digital payments?", "answer": "Many may, but acceptance varies. Carry some small cash as a backup."},
            {"question": "Can I walk to Toorji Ka Jhalra afterwards?", "answer": "Yes. It is a separate nearby stop in the old city."},
            {"question": "Is there space for a stroller?", "answer": "The busiest lanes can be difficult. A quieter hour and a shorter route around the square are easier."}
         ]'::jsonb, 510),
        ('toorji-ka-jhalra', 'Toorji Ka Jhalra Bavdi', '20–40 minutes', 'Historic Stepwell & Water Heritage',
         'See the repeating sandstone stairways of an old Jodhpur stepwell built to reach water as its level changed.',
         'Toorji Ka Jhalra drops below the old-city streets in tiers of stone stairs. From the perimeter, the diagonal flights reveal how people could reach different water levels over time.

Look from a few safe viewpoints to understand the geometry. The old lanes around the stepwell make it a useful short stop between the market and other neighbourhood sights.',
         ARRAY['Sandstone stair geometry', 'Historic water access', 'Old-city setting', 'Perimeter viewpoints'],
         '[
            {"title": "Stepwell photography", "text": "Use stable public viewpoints and frame the stair patterns from above."},
            {"title": "Water heritage stop", "text": "Observe how the stairs connect landings at different levels."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Near Sardar Market, Jodhpur old city"},
            {"label": "Suggested visit", "value": "20–40 minutes"},
            {"label": "Approach", "value": "Walk from the clock tower area through nearby lanes."},
            {"label": "Terrain", "value": "Steep stair faces and exposed edges. Use safe perimeter viewpoints."},
            {"label": "Access", "value": "Follow local restrictions and keep behind barriers."},
            {"label": "Visit timing", "value": "Daylight makes it easier to see the stair layout and footing."}
         ]'::jsonb,
         '[
            {"question": "Can I see the whole pattern without going down?", "answer": "Yes. The layout is easiest to understand from the public viewpoints above."},
            {"question": "Can I walk down the stairs?", "answer": "Follow barriers and posted directions. Plan your visit around the perimeter."},
            {"question": "May I swim or jump into the water?", "answer": "Keep out of the water and off the exposed edges."},
            {"question": "Is the stepwell free to see?", "answer": "Plan for an exterior viewing stop and follow any access rules posted at the site."},
            {"question": "Is this close to Ghanta Ghar?", "answer": "Yes. The two stops are an easy pairing on foot through the old city."},
            {"question": "How much time do I need?", "answer": "Twenty to forty minutes is enough for the viewpoints and a few photos."},
            {"question": "Is it a safe stop for young children?", "answer": "Keep children close and use areas away from the stair edges and water."}
         ]'::jsonb, 520)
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
