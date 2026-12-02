-- Udaipur individual sightseeing drafts under the Rajasthan destination.
-- Sources:
-- https://www.tourism.rajasthan.gov.in/udaipur.html
-- https://citypalacemuseum.org/planyourvisit
-- https://citypalacemuseum.org/docs/faq.pdf
-- https://wzccindia.com/bagore-ki-haveli-museum-a-historical-place/
-- https://wzccindia.com/2638-2/
-- https://udaipurmc.org/uploads/1632133910-4213.pdf
WITH attractions (slug, title, duration, category, summary, overview, highlights, activities, travel_info, faqs, sort_order) AS (
    VALUES
        ('city-palace-udaipur', 'Udaipur City Palace', '2–3 hours', 'Palace Museum & Mewar Heritage',
         'Explore the courtyards, decorated rooms and balconies of the Mewar palace complex above Lake Pichola.',
         'Built in stages by successive rulers, the palace complex follows the contours of the hill above the lake. Its museum route moves between small chambers, open courtyards and elevated views that show how the complex relates to the old city and waterfront.

Take time for the decorated rooms and collections before heading back to the lower courtyards. A boat trip is a separate outing, even if you depart from a jetty near the palace.',
         ARRAY['Lake-facing balconies', 'Mewar palace architecture', 'Decorated courtyards', 'City Palace Museum'],
         '[
            {"title": "Museum and courtyard route", "text": "Follow the museum’s visitor circuit through the permitted palace rooms and courtyards."},
            {"title": "Palace viewpoint stop", "text": "Pause at designated balconies for views of the lake and the old city."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Eastern shore of Lake Pichola, Udaipur"},
            {"label": "Suggested visit", "value": "2–3 hours"},
            {"label": "Approach", "value": "Check the museum’s visitor entrance, ticket counters and nearest drop-off."},
            {"label": "Terrain", "value": "Historic interiors have stairways and narrow passages. Ask about the accessible route."},
            {"label": "Admission", "value": "Check museum charges and any separate arrangements for guides, equipment or boat trips."},
            {"label": "What to bring", "value": "A confirmed ticket if booked online and only the bags the museum allows."}
         ]'::jsonb,
         '[
            {"question": "Does a museum ticket include a boat ride?", "answer": "Treat museum admission and boating as separate unless your booking expressly includes both."},
            {"question": "Is the whole museum wheelchair accessible?", "answer": "Ask the museum about its accessible route and available assistance. Some historic sections have stairs."},
            {"question": "Can I take photos indoors?", "answer": "Check the museum’s policy for galleries, personal photography and camera equipment before entering."},
            {"question": "Where can I leave a large bag?", "answer": "The museum lists cloakroom and locker facilities near Badi Pol. Check availability and accepted items."},
            {"question": "How long does the main museum route take?", "answer": "Allow two to three hours for a comfortable route with stops in the galleries and courtyards."},
            {"question": "Can I combine the palace and Jagdish Temple?", "answer": "Yes. Both are in the old city. Leave time for the temple’s steps and worship schedule."},
            {"question": "Should I book ahead?", "answer": "Check the museum’s booking options and current opening arrangements, particularly on weekends and holidays."}
         ]'::jsonb, 530),
        ('lake-pichola', 'Lake Pichola', '1.5–2.5 hours including boarding', 'Lake Sightseeing & Boat Rides',
         'See Udaipur from the water, with City Palace, stepped ghats and island buildings framed by the surrounding hills.',
         'Lake Pichola sits against Udaipur’s old city, with the palace on the eastern bank and Jag Mandir and Jag Niwas on islands. From a boat, the waterfront unfolds in a different order than it does on foot, from palace balconies to the steps of the ghats.

Pick a route by its departure jetty, time on the water and whether it includes a landing. If boats are suspended, walk the lakeshore and compare the views from the public ghats.',
         ARRAY['City Palace waterfront', 'Lake ghats', 'Jag Mandir views', 'Island architecture', 'Sunset reflections'],
         '[
            {"title": "Lake cruise", "text": "Board an authorised service and confirm the exact route, duration and safety arrangements."},
            {"title": "Lakeside walk", "text": "Compare views from the ghats if you prefer a land-based visit."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Central Udaipur"},
            {"label": "Suggested visit", "value": "1.5–2.5 hours including boarding"},
            {"label": "Approach", "value": "Confirm your operator’s jetty and arrive before the agreed boarding time."},
            {"label": "Boat access", "value": "Ask about steps, boarding assistance and life jackets."},
            {"label": "Route options", "value": "Confirm whether the ticket is a lake circuit or includes an island stop."},
            {"label": "Weather", "value": "Boat service depends on local conditions and water levels."}
         ]'::jsonb,
         '[
            {"question": "Where do the boats leave from?", "answer": "Departure points vary. Confirm the jetty name and directions on your specific booking."},
            {"question": "Does every cruise stop at Jag Mandir?", "answer": "No. Some trips are circuits only. Check whether your fare includes a landing."},
            {"question": "Is a sunset boat ride worth it?", "answer": "Late light is good for waterfront views. If sunset departures are full or suspended, try a daylight ride or a ghat viewpoint."},
            {"question": "Can I go with small children?", "answer": "Ask about child-sized life jackets and boarding conditions. Keep children seated and follow crew instructions."},
            {"question": "Can I visit Jag Niwas on a normal sightseeing cruise?", "answer": "Expect to see the building from the water. An island landing requires its own access arrangements."},
            {"question": "Can I still enjoy the lake if boat trips are suspended?", "answer": "Yes. Ambrai and Gangaur Ghat offer different views from land."},
            {"question": "Do boat schedules and fares stay the same?", "answer": "Operators, routes and time slots differ. Confirm the current fare, inclusions and departure time before paying."}
         ]'::jsonb, 540),
        ('ambrai-ghat', 'Ambrai Ghat', '30–60 minutes', 'Lakefront Views & Photography',
         'Look across Lake Pichola to City Palace from a ghat on the opposite shore, then linger as the light changes over the water.',
         'Ambrai Ghat, also recorded as Amrai Ghat, opens onto one of Udaipur’s familiar lake views. From the shore you can see the scale of the palace complex against the houses and hills behind it.

Visit in daylight for architectural details or near dusk to see reflections change. Leave room for other visitors at the water’s edge and follow current access arrangements.',
         ARRAY['City Palace panorama', 'Lake Pichola reflections', 'Opposite-shore viewpoint', 'Dusk photography'],
         '[
            {"title": "Palace skyline photography", "text": "Frame the eastern shore from a stable spot away from the water’s edge."},
            {"title": "Neighbourhood walk", "text": "Allow time for the approach through nearby old-city lanes."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Opposite City Palace, Lake Pichola, Udaipur"},
            {"label": "Suggested visit", "value": "30–60 minutes"},
            {"label": "Approach", "value": "Expect a short walk from an old-city drop-off through the lanes on the opposite shore."},
            {"label": "Terrain", "value": "The waterfront has steps, uneven stone and exposed edges."},
            {"label": "Visit timing", "value": "Late afternoon through dusk for changing light on the palace and lake."},
            {"label": "Admission", "value": "Check current public ghat access, hours and any entry charge locally."}
         ]'::jsonb,
         '[
            {"question": "Is Ambrai Ghat the same as Gangaur Ghat?", "answer": "No. They are on opposite sides of this part of Lake Pichola and face different views."},
            {"question": "Do I need a restaurant reservation to go to the ghat?", "answer": "It is a separate waterfront stop. Check entry arrangements for the public ghat."},
            {"question": "Is it worth visiting before sunset?", "answer": "Yes. Arrive before dusk if you want to see the palace in daylight as well as at twilight."},
            {"question": "Can a taxi drop me right at the waterfront?", "answer": "Narrow old-city lanes can limit access, so expect to walk the final stretch."},
            {"question": "Is the ghat suitable for children?", "answer": "Visit from the upper or set-back areas and keep children away from exposed edges and steps into water."},
            {"question": "Is there a fee for photos or video?", "answer": "Check current site rules and ask before using a tripod or professional equipment."},
            {"question": "Can I book a Lake Pichola cruise at Ambrai Ghat?", "answer": "Use the jetty specified by your operator. Ambrai is best planned as a shore viewpoint."}
         ]'::jsonb, 550),
        ('bagore-ki-haveli', 'Bagore Ki Haveli', '1–1.5 hours for the museum', 'Haveli Museum & Folk Performance',
         'Explore a restored lakeside mansion and, if you choose, return for the separately ticketed Dharohar folk programme.',
         'Bagore Ki Haveli was built for Amar Chand Badwa, a prime minister of Mewar. Its courtyards, narrow passages and decorated interiors show how a large lakeside residence was arranged. Museum displays add context on dress, interiors and artistic traditions.

The West Zone Cultural Centre also stages Dharohar here. Treat the daytime museum and an evening performance as separate parts of the itinerary.',
         ARRAY['Restored haveli rooms', 'Lakefront courtyards', 'Museum collections', 'Dharohar folk programme'],
         '[
            {"title": "Museum circuit", "text": "Explore the display rooms and courtyards open on the day of your visit."},
            {"title": "Dharohar performance", "text": "Check the West Zone Cultural Centre listing and book separately if you want to attend."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Gangaur Ghat, Udaipur old city"},
            {"label": "Suggested visit", "value": "1–1.5 hours for the museum"},
            {"label": "Approach", "value": "Walk through the old city to the entrance beside Gangaur Ghat."},
            {"label": "Terrain", "value": "Expect steps and narrow passages in parts of the historic building."},
            {"label": "Admission", "value": "Check separate museum and performance tickets and reporting times."},
            {"label": "Visit timing", "value": "Visit the museum by day and leave a separate slot for the performance."}
         ]'::jsonb,
         '[
            {"question": "Can I use a museum ticket for Dharohar?", "answer": "Check both ticket types. The museum and folk show are separate experiences."},
            {"question": "Where do I book the performance?", "answer": "Use the booking link published by the West Zone Cultural Centre and confirm the date and reporting time."},
            {"question": "What might I see at the show?", "answer": "Expect Rajasthani folk performance. The actual dance or music programme may vary."},
            {"question": "Can I visit the museum and see the show on the same day?", "answer": "Yes. Plan for a gap if the museum closes before the evening admission time."},
            {"question": "Is the haveli next to Gangaur Ghat?", "answer": "Yes. The museum entrance and ghat are neighbouring stops."},
            {"question": "Are there many stairs?", "answer": "Some rooms and levels involve narrow stairs. Ask staff about the simplest route on arrival."},
            {"question": "Can I record the performance?", "answer": "Check the current policy for personal photographs, video and camera equipment before the show."}
         ]'::jsonb, 560),
        ('jagdish-temple-udaipur', 'Jagdish Temple', '30–60 minutes', 'Active Temple & Indo-Aryan Architecture',
         'Climb to an active Vishnu temple known for its carved exterior, tall tower and prominent position above Jagdish Chowk.',
         'Built in the seventeenth century, Jagdish Temple looks over one of the old city’s busiest junctions. Sculpted panels and projecting bands give the upper structure texture, while the staircase makes the ascent part of the experience.

Observe the building from the court and follow worshippers’ directions around the shrine. Allow time to remove footwear and leave the main circulation clear during prayers.',
         ARRAY['Carved temple exterior', 'Vishnu shrine', 'Steep entrance staircase', 'Jagdish Chowk setting'],
         '[
            {"title": "Temple architecture visit", "text": "Look at the carvings from the court and follow the permitted visitor route."},
            {"title": "Old-city heritage walk", "text": "Continue from Jagdish Chowk toward City Palace or Gangaur Ghat."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Jagdish Chowk, Udaipur old city"},
            {"label": "Suggested visit", "value": "30–60 minutes"},
            {"label": "Approach", "value": "Walk to Jagdish Chowk near the City Palace precinct."},
            {"label": "Terrain", "value": "The main visitor approach climbs a steep flight of stone steps."},
            {"label": "Etiquette", "value": "Dress modestly, remove shoes where required and give worshippers space."},
            {"label": "Visit timing", "value": "Ask about prayer times and any pause in visitor access."}
         ]'::jsonb,
         '[
            {"question": "Who is Jagdish Temple dedicated to?", "answer": "The main shrine is dedicated to Vishnu."},
            {"question": "What should I wear?", "answer": "Cover shoulders and knees, and follow instructions about footwear and permitted bags."},
            {"question": "Can I visit during worship?", "answer": "Follow staff directions. Visitor circulation may be restricted during prayers or busy festivals."},
            {"question": "Is there an accessible way to the shrine?", "answer": "Ask locally about any alternative approach. The main staircase is steep."},
            {"question": "Can I photograph the shrine?", "answer": "Ask before taking photos indoors. Focus on exterior details where photography is permitted."},
            {"question": "How far is it from City Palace?", "answer": "It is near the palace precinct and can be paired on foot, allowing time for the steps."},
            {"question": "Can I see anything from street level?", "answer": "Yes. The staircase and upper tower are visible from the square, though the courtyard offers closer views."}
         ]'::jsonb, 570),
        ('gangaur-ghat', 'Gangaur Ghat', '20–45 minutes', 'Lakefront Heritage & Old-City Walking',
         'Step from Udaipur’s old lanes onto a lakeside ghat beside Bagore Ki Haveli, where the broad water opens out beyond the stone steps.',
         'Gangaur Ghat pairs a view across Lake Pichola with the texture of the old city right behind it. The waterfront is a useful place to pause between the haveli and Jagdish Chowk. Its name also reflects the ghat’s association with Gangaur celebrations.

On ordinary days it works as a short photography and walking stop. During festivals, allow for crowds and follow the local arrangements around processions and ceremonies.',
         ARRAY['Lake-facing stone steps', 'Views across Lake Pichola', 'Bagore Ki Haveli next door', 'Gangaur festival association'],
         '[
            {"title": "Shoreline photography", "text": "Take a short stop on stable ground for lake and architecture views."},
            {"title": "Heritage walking loop", "text": "Link the ghat to Bagore Ki Haveli and Jagdish Chowk through the old city."}
         ]'::jsonb,
         '[
            {"label": "Area", "value": "Beside Bagore Ki Haveli, Lake Pichola, Udaipur"},
            {"label": "Suggested visit", "value": "20–45 minutes"},
            {"label": "Approach", "value": "Walk from Jagdish Chowk through the lanes to the lakefront."},
            {"label": "Terrain", "value": "Stone steps, uneven paving and exposed areas near the water."},
            {"label": "Festival planning", "value": "Check local notices for procession dates, routes and access."},
            {"label": "Visit timing", "value": "Try a quieter daylight stop for a short walk, or dusk for lake light."}
         ]'::jsonb,
         '[
            {"question": "Is Gangaur Ghat the entrance to Bagore Ki Haveli?", "answer": "They are neighbouring stops. Follow signs to the museum entrance for tickets and interior access."},
            {"question": "Which ghat gives the more direct view of City Palace?", "answer": "Ambrai Ghat is across the lake from the palace. Gangaur is convenient for the museum and the old-city waterfront."},
            {"question": "Can I watch Gangaur celebrations here?", "answer": "The ghat is associated with the festival. Check the confirmed local programme and viewing access for your dates."},
            {"question": "Can I rely on finding a boat here?", "answer": "Plan it as a shore visit and use your cruise operator’s confirmed departure jetty."},
            {"question": "How long should I allow before a Bagore show?", "answer": "Leave time for both the lakefront stop and the show’s separate reporting and admission arrangements."},
            {"question": "Can I walk there from Jagdish Temple?", "answer": "Yes. Follow the old-city lanes downhill and allow time for pedestrian traffic."},
            {"question": "Is it safe to stand on the lowest steps?", "answer": "Stay on stable, dry surfaces away from the water, especially with children or after rain."}
         ]'::jsonb, 580)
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
