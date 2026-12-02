-- Thailand individual sightseeing drafts. Media is supplied in the tour editor before publishing.
-- Selection informed by Thailand's provincial visitor totals and TAT destination guides:
-- https://www.nso.go.th/public/e-book/Statistical-Yearbook/SYB-2026_webPage/File_SYB/2026/17/T_17.2_2026.pdf
-- https://www.tourismthailand.org/
-- https://www.royalgrandpalace.th/en/visit/practical-information
-- https://www.tatnews.org/2026/10/the-andaman-opens-its-doors-again/
WITH attractions (slug, title, area, duration, category, summary, overview, highlights, activities, faqs, sort_order) AS (
    VALUES
        ('grand-palace-bangkok', 'Grand Palace and Temple of the Emerald Buddha', 'Bangkok · Rattanakosin', '2–3 hours', 'Royal Heritage & Temple Sightseeing',
         'Follow Bangkok’s royal history through gilded roofs, mural-lined galleries and the sacred temple that houses the Emerald Buddha.',
         'Begin at Wat Phra Kaew, where ornate guardians frame the temple precinct and paintings along the galleries tell stories from the Ramakien. Continue through the public areas of the Grand Palace to see how Thai rooflines and European architectural details meet on ceremonial buildings.

Leave time for the details between the main stops: coloured glass, patterned roof tiles and finely worked mythological figures. The temple is a place of worship, and parts of the palace complex may close for royal functions.',
         ARRAY['Emerald Buddha temple', 'Ramakien mural galleries', 'Ceremonial palace architecture', 'Gilded stupas and guardian figures'],
         '[
            {"title": "Royal precinct walk", "text": "Follow the public visitor route through the temple and palace grounds."},
            {"title": "Mural viewing", "text": "Look for narrative scenes along the temple galleries."}
         ]'::jsonb,
         '[
            {"question": "What should I wear to the Grand Palace?", "answer": "Cover your shoulders and wear long trousers or a long skirt. Check the palace’s official dress guide before visiting."},
            {"question": "Can I visit Wat Pho on the same day?", "answer": "Yes. It is nearby, but reserve separate time for each complex and check their opening arrangements."}
         ]'::jsonb, 10),
        ('wat-pho', 'Wat Pho and the Reclining Buddha', 'Bangkok · Rattanakosin', '1–2 hours', 'Temple Heritage & Thai Wellness',
         'Step inside the hall of Bangkok’s Reclining Buddha, then explore tiled stupas, shady courtyards and Thailand’s traditional massage heritage.',
         'The Reclining Buddha almost fills its hall, drawing attention from its gilded face to the mother-of-pearl designs on its feet. Outside, the quieter courtyards offer a contrasting view of the complex, with clustered chedis and long galleries of Buddha images.

Wat Pho is also associated with traditional Thai medicine and massage. A visit can focus on the religious architecture or include time for a separately arranged massage.',
         ARRAY['Reclining Buddha', 'Mother-of-pearl foot panels', 'Royal chedis', 'Buddha galleries'],
         '[
            {"title": "Temple courtyard walk", "text": "Explore the galleries and tiled chedis beyond the main hall."},
            {"title": "Traditional Thai massage", "text": "Check availability and book a session separately if desired."}
         ]'::jsonb,
         '[
            {"question": "Do I need to remove my shoes?", "answer": "Follow the signs at shrine entrances and dress modestly throughout the active temple."},
            {"question": "Is massage included with admission?", "answer": "Plan for a separately priced session and allow extra time for availability."}
         ]'::jsonb, 20),
        ('wat-arun', 'Wat Arun', 'Bangkok · Thonburi', '1–1.5 hours', 'Temple Architecture & Riverside Sightseeing',
         'Cross the Chao Phraya to explore a temple whose porcelain-covered towers are among Bangkok’s most recognisable riverside landmarks.',
         'From the water, Wat Arun’s central prang gives the temple its distinct silhouette. Inside the grounds, ceramic fragments and floral motifs turn the tower surfaces into a mosaic best appreciated from close range.

Walk around the base and through the precinct for different angles. The opposite bank offers another perspective, particularly as evening light settles behind the temple.',
         ARRAY['Porcelain-clad central prang', 'Chao Phraya riverfront', 'Floral ceramic details', 'Temple courtyards'],
         '[
            {"title": "Cross-river ferry ride", "text": "Check the local crossing from the Tha Tien side and view the temple from the water."},
            {"title": "Architecture photography", "text": "Compare close-up ceramic patterns with a wider riverbank view."}
         ]'::jsonb,
         '[
            {"question": "Can I combine Wat Arun and Wat Pho?", "answer": "Yes. They stand on opposite banks near Tha Tien. Check the current ferry service."},
            {"question": "Can I climb the main tower?", "answer": "Use only the levels open to visitors. The steps are steep, and permitted access may change."}
         ]'::jsonb, 30),
        ('chatuchak-weekend-market', 'Chatuchak Weekend Market', 'Bangkok · Chatuchak', '2–3 hours', 'Shopping & Street Food',
         'Browse a maze of stalls selling fashion, homewares, crafts and snacks at Bangkok’s best-known weekend market.',
         'Chatuchak is arranged in numbered sections, but the experience is as much about wandering as shopping. Choose a few categories first, then weave through covered aisles where handmade objects, vintage clothing and household pieces sit beside quick lunch counters.

A short visit works best with a meeting point and a break between sections. The transport links nearby make it easy to continue elsewhere in Bangkok afterwards.',
         ARRAY['Numbered market sections', 'Independent craft stalls', 'Vintage clothing', 'Thai snacks'],
         '[
            {"title": "Market browsing", "text": "Use section numbers to find the kinds of stalls you want to visit."},
            {"title": "Snack stop", "text": "Try a small meal or cold drink between the covered lanes."}
         ]'::jsonb,
         '[
            {"question": "Are all sections open on weekdays?", "answer": "The main general market operates on weekends. Some specialist sections follow separate schedules."},
            {"question": "How do I get there by public transport?", "answer": "Mo Chit BTS and Chatuchak Park or Kamphaeng Phet MRT are nearby. Pick the station closest to your section."}
         ]'::jsonb, 40),
        ('yaowarat-chinatown', 'Yaowarat Chinatown', 'Bangkok · Samphanthawong', '2–3 hours', 'Street Food & Neighbourhood Walks',
         'Follow Bangkok’s Chinatown from temple courtyards and narrow trading lanes to the brightly lit food stalls of Yaowarat Road.',
         'By day, side streets show the district’s working history through gold shops, Chinese shrines and specialist food suppliers. As evening approaches, vendors serve noodles, seafood and desserts along Yaowarat, with queues forming at different corners.

Walk part of the main road, then step into the smaller lanes for a change of pace. A food-focused visit is easiest when you share a few dishes and leave time between stops.',
         ARRAY['Yaowarat food stalls', 'Chinese shrines', 'Traditional shophouses', 'Old trading lanes'],
         '[
            {"title": "Street-food walk", "text": "Choose a few stops and share dishes to sample different styles of cooking."},
            {"title": "Temple and lane walk", "text": "Visit Wat Mangkon and explore the surrounding shopfronts on foot."}
         ]'::jsonb,
         '[
            {"question": "Is Chinatown better during the day or evening?", "answer": "Visit during daylight for shrines and trading lanes. Go in the evening for the main street-food atmosphere."},
            {"question": "What is the nearest MRT station?", "answer": "Wat Mangkon MRT is close to the central Yaowarat shopping and dining area."}
         ]'::jsonb, 50),
        ('damnoen-saduak-floating-market', 'Damnoen Saduak Floating Market', 'Ratchaburi · Damnoen Saduak', '2–3 hours on site', 'Canal Cruises & Market Sightseeing',
         'Explore a canal market where vendors sell fruit, snacks and cooked dishes from boats and waterside stalls.',
         'At Damnoen Saduak, the canals are the lanes. Boats pass beneath footbridges as vendors reach for produce or prepare food alongside the banks. A ride gives a water-level view, while walking around the central market leaves more time to compare stalls.

The market is outside Bangkok, so allow separate road travel and ask what a boat trip covers before you agree to a fare.',
         ARRAY['Canal vendors', 'Footbridge viewpoints', 'Thai fruit and snacks', 'Waterside stalls'],
         '[
            {"title": "Canal boat ride", "text": "Agree on the route, duration and total price before boarding."},
            {"title": "Market tasting", "text": "Try a snack from a boat vendor or browse the stalls on foot."}
         ]'::jsonb,
         '[
            {"question": "Do I need a boat to see the market?", "answer": "You can watch from bridges and browse on foot. The boat is a separate way to explore the canals."},
            {"question": "Why do tours leave Bangkok early?", "answer": "An early departure leaves more time at the market before the main daytime crowds and return traffic."}
         ]'::jsonb, 60),
        ('maeklong-railway-market', 'Maeklong Railway Market', 'Samut Songkhram · Mae Klong', '1–2 hours on site', 'Markets & Railway Sightseeing',
         'Watch vendors fold back their awnings as a train passes through an active fresh market.',
         'Maeklong’s market runs along a working railway. Produce and seafood stalls fill the narrow space around the tracks between services, then sellers pull awnings and baskets clear when the train approaches.

Choose a safe viewing spot before the service arrives. Once the train has passed, stay to see how quickly the lanes return to everyday trading.',
         ARRAY['Working railway through the market', 'Retractable awnings', 'Fresh produce and seafood stalls'],
         '[
            {"title": "Train-passage viewing", "text": "Watch from a position designated by staff or vendors and keep clear of the tracks."},
            {"title": "Market walk", "text": "Browse the stalls after the route has safely reopened."}
         ]'::jsonb,
         '[
            {"question": "What time does the train pass?", "answer": "Check the current State Railway timetable and ask locally, as actual passage times can differ from the schedule."},
            {"question": "Can I combine it with a floating market?", "answer": "Yes. It is often paired with Damnoen Saduak, but check train timing before setting the order of stops."}
         ]'::jsonb, 70),
        ('ayutthaya-historical-park', 'Ayutthaya Historical Park', 'Ayutthaya · Historic Island', 'Half day', 'UNESCO Heritage & Archaeology',
         'Explore the former Siamese capital through brick temple ruins, monumental stupas and the famous Buddha head framed by tree roots.',
         'Ayutthaya’s surviving temples reveal the scale of a capital once built around rivers and canals. Wat Mahathat is known for its Buddha head among tree roots, while the three chedis at Wat Phra Si Sanphet mark the former royal temple.

The sites are spread out across an active city. Choose a manageable route and allow time to understand how each compound served a different role.',
         ARRAY['Wat Mahathat', 'Wat Phra Si Sanphet', 'Brick stupas and ruined prangs', 'UNESCO historic city'],
         '[
            {"title": "Temple circuit", "text": "Visit a small group of ruins on foot, by bicycle or with a local driver."},
            {"title": "Heritage photography", "text": "Photograph the grounds while respecting signs around sacred images and fragile structures."}
         ]'::jsonb,
         '[
            {"question": "Can I visit Ayutthaya as a day trip from Bangkok?", "answer": "Yes. Allow rail or road travel time and plan transport between the ruins after arrival."},
            {"question": "Does one ticket cover every temple?", "answer": "Admission arrangements differ by site. Check which temples a pass or tour ticket covers."}
         ]'::jsonb, 80),
        ('bridge-on-river-kwai', 'Bridge on the River Kwai and Thai–Burma Railway', 'Kanchanaburi · Tha Makham', '2–3 hours', 'Railway History & Riverside Sightseeing',
         'See the railway bridge and learn about the prisoners of war and civilian labourers who endured forced labour during its construction.',
         'The bridge over the Khwae Yai still carries trains. It is one point on the wartime railway and makes more sense alongside local museums or memorial sites that document who built the line and under what conditions.

Take time by the river to view the bridge from the bank. For more context, visit the railway museum and war cemetery near Kanchanaburi station.',
         ARRAY['River bridge', 'Active railway line', 'Wartime history', 'Railway museum and cemetery nearby'],
         '[
            {"title": "Riverside walk", "text": "See the bridge from the bank and follow posted restrictions near the active tracks."},
            {"title": "Railway history visit", "text": "Visit the nearby museum and cemetery to understand the human cost of construction."}
         ]'::jsonb,
         '[
            {"question": "Can I take the train across the bridge?", "answer": "Scheduled services use the line. Check current timetables and boarding stations before planning the journey."},
            {"question": "Is this the same stop as Hellfire Pass?", "answer": "Hellfire Pass is farther along the historic route and requires a separate journey."}
         ]'::jsonb, 90),
        ('erawan-waterfalls', 'Erawan Waterfalls', 'Kanchanaburi · Erawan National Park', '3–5 hours on site', 'Waterfalls & Forest Hiking',
         'Follow a forest trail beside a seven-tier waterfall, passing limestone pools and cascades along the way.',
         'Erawan’s lower pools are closer to the entrance, while steeper and more uneven terrain leads toward the upper tiers. The shape of the cascades changes as the stream steps down through the forest.

Choose the tiers that fit your time and footing. Pool access depends on park rules and water conditions, so ask staff which areas are open before setting out.',
         ARRAY['Seven waterfall tiers', 'Limestone pools', 'Forest trail', 'Lower and upper cascades'],
         '[
            {"title": "Waterfall trail hike", "text": "Start at the lower pools and turn back where the terrain or timing calls for it."},
            {"title": "Designated pool swim", "text": "Swim only where park staff permit it and follow equipment rules."}
         ]'::jsonb,
         '[
            {"question": "Can I swim at every tier?", "answer": "No. Ask park staff which pools are open and what flotation equipment is required."},
            {"question": "Do I have to hike to the top?", "answer": "You can visit just the lower tiers for a shorter outing. The upper route is rougher and takes longer."}
         ]'::jsonb, 100),
        ('sanctuary-of-truth', 'Sanctuary of Truth', 'Chonburi · North Pattaya', '1.5–2 hours', 'Wooden Architecture & Cultural Sightseeing',
         'Explore a seaside monument where carved wooden figures and layered rooflines tell stories drawn from Asian religious traditions.',
         'The building is covered in hand-carved timber, from tall spires to panels filled with figures. A guided visit helps explain how the scenes fit together and why the structure continues to evolve as artisans repair and extend its carvings.

Walk the grounds for a view of the complex against the sea, then look closely at the woodwork inside.',
         ARRAY['Carved timber halls', 'Mythological figures', 'Coastal viewpoint', 'Ongoing craftsmanship'],
         '[
            {"title": "Guided timber hall visit", "text": "Join the on-site visitor route and hear the stories behind selected carvings."},
            {"title": "Coastal photography", "text": "Compare the exterior’s layered rooflines from the grounds."}
         ]'::jsonb,
         '[
            {"question": "Is it an active temple?", "answer": "It is a cultural monument and museum with religious imagery. Follow visitor dress and conduct rules."},
            {"question": "Do I need to wear a helmet?", "answer": "Follow staff instructions and use the safety equipment supplied for the visitor route."}
         ]'::jsonb, 110),
        ('nong-nooch-tropical-garden', 'Nong Nooch Tropical Garden', 'Chonburi · Na Chom Thian', '3–4 hours', 'Botanical Gardens & Family Sightseeing',
         'Spend a few hours among formal gardens, tropical plant collections and large themed displays south of Pattaya.',
         'Nong Nooch brings different garden designs into one sprawling site. Formal planting gives way to palm collections, themed sculptures and elevated views over landscaped sections.

Choose a few garden areas before setting off, especially in hot weather. The site is large enough to spend several hours without covering every route.',
         ARRAY['Formal gardens', 'Tropical palm collections', 'Themed displays', 'Elevated garden views'],
         '[
            {"title": "Garden circuit", "text": "Follow the marked route through the sections that interest you most."},
            {"title": "Botanical photography", "text": "Look for contrasts between geometric beds and tropical plant forms."}
         ]'::jsonb,
         '[
            {"question": "Can I see the main gardens without walking the whole site?", "answer": "Check which sightseeing transport options are operating and which areas they serve."},
            {"question": "Is admission the same for every activity?", "answer": "Check your ticket for which garden areas, transport or scheduled programmes are included."}
         ]'::jsonb, 120),
        ('koh-larn', 'Koh Larn Coral Island', 'Chonburi · Off Pattaya', 'Half to full day', 'Beaches & Island Leisure',
         'Cross from Pattaya to a small island with sandy bays, turquoise water and hill views back toward the mainland.',
         'Koh Larn’s beaches vary in pace. Tawaen is a busy landing and swimming area, while smaller bays can suit a slower beach stop. Local transport links the piers and beaches, so choose your route around the boat you plan to catch back.

Use marked swim zones and confirm fares and operating conditions before adding a water activity.',
         ARRAY['Pattaya boat crossing', 'Tawaen Beach', 'Smaller island bays', 'Views toward the mainland'],
         '[
            {"title": "Beach and swimming stop", "text": "Choose a beach and use its marked swim zone when conditions allow."},
            {"title": "Island viewpoint visit", "text": "Arrange local transport between a pier, a beach and a hill viewpoint."}
         ]'::jsonb,
         '[
            {"question": "Where do boats leave Pattaya?", "answer": "Check current services at Bali Hai Pier and confirm which Koh Larn pier or beach your boat serves."},
            {"question": "Can I visit and return on the same day?", "answer": "Yes. Check the final return sailing and allow time to get back to the departure point."}
         ]'::jsonb, 130),
        ('phuket-old-town', 'Phuket Old Town', 'Phuket · Talat Yai', '2–3 hours', 'Heritage Walks & Local Food',
         'Explore colourful shophouses, courtyards and local kitchens in the trading district that grew with Phuket’s tin industry.',
         'Thalang, Dibuk and nearby streets reveal a town shaped by trade and migration. Painted façades, shutters and tiled thresholds lead into narrow buildings with deep interiors, while cafés and small museums occupy some of the old shop spaces.

The area is walkable in short loops. Choose daylight for architectural detail or time a visit around the Sunday walking street for a busier market atmosphere.',
         ARRAY['Thalang Road', 'Sino-Portuguese shophouses', 'Local Phuket food', 'Sunday Walking Street'],
         '[
            {"title": "Old Town architecture walk", "text": "Walk between Thalang, Soi Romanee and Dibuk to compare façades."},
            {"title": "Local food stop", "text": "Try Phuket dishes such as Hokkien noodles or an o-aew dessert."}
         ]'::jsonb,
         '[
            {"question": "When is the main walking street market?", "answer": "It normally takes place on Sunday on Thalang Road. Verify the schedule around holidays or special events."},
            {"question": "Is Old Town near the main Phuket beaches?", "answer": "It is inland from the west-coast beaches. Allow separate road travel from Patong, Kata or Karon."}
         ]'::jsonb, 140),
        ('patong-beach', 'Patong Beach', 'Phuket · Kathu', '2–4 hours', 'Beach Leisure & Nightlife',
         'Spend time on Phuket’s busiest beachfront, then explore the lively streets that extend inland from the bay.',
         'Patong’s long crescent makes it easy to split a visit between a beachfront walk, a swim when conditions allow and dinner nearby. The beachfront and the nightlife streets have very different rhythms, so pick a time that matches the outing you want.

Sea conditions change with the season and day. Follow beach flags and leave the water when lifeguards advise it.',
         ARRAY['Crescent beach', 'Beachfront promenade', 'Sunset views', 'Central Patong entertainment streets'],
         '[
            {"title": "Beachfront walk", "text": "Follow the shoreline for a view across the full curve of the bay."},
            {"title": "Designated swimming", "text": "Use marked areas when open and follow lifeguard instructions."}
         ]'::jsonb,
         '[
            {"question": "Can I swim during the rainy season?", "answer": "Only when the flags and lifeguards indicate it is safe. Stay out of the water when red flags are flying."},
            {"question": "Is Bangla Road part of the beach?", "answer": "It is a separate entertainment street a short walk inland from the beachfront."}
         ]'::jsonb, 150),
        ('wat-chalong', 'Wat Chalong', 'Phuket · Chalong', '1–1.5 hours', 'Buddhist Heritage & Temple Sightseeing',
         'Visit one of Phuket’s principal temples and explore its tiered chedi, murals and active worship halls.',
         'At Wat Chalong, worshippers gather in halls associated with revered monks. The large chedi rises over the complex and contains painted scenes from Buddhist tradition, giving visitors a chance to see both ceremonial architecture and personal devotional practice.

Take a slow circuit and leave room for worshippers at shrines and entrances.',
         ARRAY['Phra Mahathat chedi', 'Buddhist mural scenes', 'Worship halls', 'Decorative rooflines'],
         '[
            {"title": "Temple precinct walk", "text": "View the chedi and prayer halls from the visitor route."},
            {"title": "Mural viewing", "text": "Look for narrative panels inside the chedi where public entry is permitted."}
         ]'::jsonb,
         '[
            {"question": "What should I wear?", "answer": "Cover shoulders and knees and follow footwear signs before entering sacred buildings."},
            {"question": "How much time should I allow?", "answer": "About an hour suits a general visit, with extra time for the chedi interiors and grounds."}
         ]'::jsonb, 160),
        ('phi-phi-islands-and-maya-bay', 'Phi Phi Islands and Maya Bay', 'Krabi · Andaman Sea', 'Full day by boat', 'Island Hopping & Marine Sightseeing',
         'Travel between Phi Phi’s limestone islands to see sheltered bays, high cliffs and the protected beach at Maya Bay.',
         'Maya Bay sits inside a horseshoe of limestone on Phi Phi Leh. The protected bay is managed separately from the snorkelling and swimming stops offered elsewhere around the islands. A day trip can combine the beach visit with another permitted reef or lagoon stop, depending on weather and the route.

Boat itineraries vary widely. Check which island is the departure point and distinguish a landing from a boat-only view when comparing routes.',
         ARRAY['Maya Bay', 'Phi Phi Leh’s cliffs', 'Protected marine park', 'Optional reef stops elsewhere'],
         '[
            {"title": "Maya Bay visit", "text": "Follow the designated arrival path and beach access rules when the park is open."},
            {"title": "Reef snorkelling", "text": "Choose an itinerary with a separate permitted snorkelling stop and suitable sea conditions."}
         ]'::jsonb,
         '[
            {"question": "Can I swim at Maya Bay?", "answer": "Plan for a protected beach visit. Follow the park’s current restrictions and swim only at separate locations where it is allowed."},
            {"question": "Do boats visit Maya Bay all year?", "answer": "The park can close seasonally or for conservation. Confirm access, ticket arrangements and the operator’s backup route."}
         ]'::jsonb, 170),
        ('railay-beach', 'Railay Beach and Phra Nang Cave Beach', 'Krabi · Railay Peninsula', 'Half to full day', 'Beaches, Caves & Rock Climbing',
         'Reach a limestone peninsula by boat to explore Railay’s beaches, cliff walls and coastal paths to Phra Nang.',
         'Steep rock separates Railay from the road network. From the landing, paths connect the east and west sides of the peninsula and continue to Phra Nang, where cliffs and cave openings frame the beach.

The main paths suit a gentle visit. Guided climbing offers a different way to experience the cliffs and should be booked with equipment and instruction included.',
         ARRAY['Longtail boat approach', 'Railay West', 'Phra Nang beach and cave', 'Limestone climbing cliffs'],
         '[
            {"title": "Peninsula walk", "text": "Explore Railay West and follow the signed route toward Phra Nang."},
            {"title": "Guided rock climbing", "text": "Book instruction matched to your ability and confirm equipment and conditions with the operator."}
         ]'::jsonb,
         '[
            {"question": "Can I reach Railay by car?", "answer": "The peninsula has no road approach. Take a boat from a serviced pier such as Ao Nang or Ao Nam Mao, depending on conditions."},
            {"question": "Do I need experience to climb?", "answer": "Some operators offer introductory routes. Check provider requirements and tell the guide your experience level when booking."}
         ]'::jsonb, 180),
        ('ao-nang-four-islands', 'Ao Nang Four Islands Boat Trip', 'Krabi · Ao Nang and offshore islets', 'Half to full day', 'Island Hopping & Snorkelling',
         'Leave the Krabi mainland for a circuit of sandy islets, distinctive limestone formations and offshore snorkelling stops.',
         'The typical Ao Nang circuit links places such as Poda and Chicken Island with the Tup Island area and Phra Nang. Each stop feels different, from a beach looking out toward a limestone stack to a sandbar whose appearance changes with the tide.

Routes depend on wind, tide and park access. Choose a trip that states where guests can land or enter the water.',
         ARRAY['Poda Island', 'Chicken Island rock formation', 'Tup Island sandbar', 'Views of the Krabi coastline'],
         '[
            {"title": "Longtail or speedboat circuit", "text": "Compare travel time and landing arrangements before choosing your boat."},
            {"title": "Snorkelling stop", "text": "Enter the water only at permitted sites when the crew confirms conditions are suitable."}
         ]'::jsonb,
         '[
            {"question": "Will I be able to walk the sandbar?", "answer": "Only when tides, access rules and conditions allow. Ask your operator to explain the timing."},
            {"question": "Is the national park fee included?", "answer": "Check the booking details, since operators may collect park admission separately."}
         ]'::jsonb, 190),
        ('phang-nga-bay-and-james-bond-island', 'Phang Nga Bay and James Bond Island', 'Phang Nga · Ao Phang Nga National Park', 'Half to full day by boat', 'Limestone Islands & Sea Canoeing',
         'Cruise past mangroves and limestone towers to the narrow rock stack made famous by a James Bond film.',
         'Ko Tapu is the upright stack seen from the shore of Khao Phing Kan. It is one landmark in a much wider bay, where sheltered water, tidal passages and sheer-sided islands give boat routes their character.

Trips can include a canoe paddle near tidal caves or a stop at the island village of Ko Panyi. Ask in advance which stops are part of your chosen route.',
         ARRAY['Ko Tapu sea stack', 'Khao Phing Kan viewpoint', 'Mangrove channels', 'Limestone caves'],
         '[
            {"title": "Bay boat cruise", "text": "Approach Khao Phing Kan from the water and use the shore viewpoint for Ko Tapu."},
            {"title": "Guided sea canoeing", "text": "Explore sheltered passages on itineraries that include paddling and where tides permit it."}
         ]'::jsonb,
         '[
            {"question": "Can I step onto the James Bond rock itself?", "answer": "The landmark stack is viewed from Khao Phing Kan or the water. Follow the park’s designated routes."},
            {"question": "Does every boat tour include canoeing?", "answer": "No. Confirm canoeing, Ko Panyi and park admission separately when comparing trips."}
         ]'::jsonb, 200),
        ('similan-islands', 'Similan Islands', 'Phang Nga · Mu Ko Similan National Park', 'Full day by boat', 'Marine National Park & Snorkelling',
         'See white-sand beaches, granite headlands and clear offshore waters in one of Thailand’s best-known marine parks.',
         'The Similans lie well off the mainland. Rounded granite boulders frame several shorelines, while approved sites around the archipelago offer different underwater views. A day trip usually balances time on the boat, a beach or viewpoint and a snorkelling stop where conditions allow.

This is a seasonal park. Check the opening calendar and ticket arrangements before making plans around a specific date.',
         ARRAY['Granite boulder formations', 'Sandy island coves', 'Designated snorkelling sites', 'Andaman Sea viewpoints'],
         '[
            {"title": "Island landing and viewpoint", "text": "Follow the designated visitor trail when the landing and viewpoint are open."},
            {"title": "Reef snorkelling", "text": "Use the permitted areas selected by the crew for the day’s conditions."}
         ]'::jsonb,
         '[
            {"question": "Are the Similans open in every season?", "answer": "No. Check current park dates for the annual monsoon closure and any weather-related restrictions."},
            {"question": "Where do boats usually leave from?", "answer": "Many trips use Thap Lamu in Phang Nga. Confirm your exact pier, check-in time and transfer arrangements."}
         ]'::jsonb, 210),
        ('doi-suthep-temple', 'Wat Phra That Doi Suthep', 'Chiang Mai · Doi Suthep', '1.5–2 hours on site', 'Mountain Temple & Lanna Heritage',
         'Climb the naga-lined approach to a gilded shrine high on the mountain above Chiang Mai.',
         'The golden chedi anchors a terrace filled with bells, shrines and decorative pavilions. Pilgrims circle the central shrine while visitors can look out toward the Chiang Mai basin when visibility is clear.

The approach is part of the visit: the staircase rises through the trees, while an incline lift offers an alternative when operating.',
         ARRAY['Golden chedi', 'Naga staircase', 'Mountain temple grounds', 'Chiang Mai basin views'],
         '[
            {"title": "Temple terrace walk", "text": "Follow the visitor route and make room for worshippers near the chedi."},
            {"title": "City viewpoint stop", "text": "Look out over the Chiang Mai basin from the terrace in clear weather."}
         ]'::jsonb,
         '[
            {"question": "Can I reach the temple without taking the stairs?", "answer": "Ask whether the incline lift is operating. There may still be walking or steps within the grounds."},
            {"question": "Is this temple in central Chiang Mai?", "answer": "It sits above the city. Allow extra time for the winding mountain road."}
         ]'::jsonb, 220),
        ('chiang-mai-old-city', 'Chiang Mai Old City', 'Chiang Mai · Within the Moat', 'Half day', 'Lanna Heritage & Walking Tours',
         'Discover the former Lanna capital through moated streets, brick temple ruins and neighbourhood cafés.',
         'The old city’s moat marks a compact area that lends itself to walking. Wat Chedi Luang’s massive brick chedi has a very different character from Wat Phra Singh’s decorated Lanna buildings. Between the compounds, smaller lanes show everyday life behind the main roads.

Pick a few temples before setting out and allow time to walk the quiet stretches between them.',
         ARRAY['Wat Chedi Luang', 'Wat Phra Singh', 'Historic moat and gates', 'Lanna architecture'],
         '[
            {"title": "Temple and moat walk", "text": "Link the central temples with a walk through the older lanes."},
            {"title": "Sunday market visit", "text": "If your visit falls on Sunday, check the walking street schedule around Ratchadamnoen Road."}
         ]'::jsonb,
         '[
            {"question": "Can I cover the old city on foot?", "answer": "Yes. Plan a short loop and take breaks between the main temple compounds."},
            {"question": "Do all the temples have the same entry rules?", "answer": "Check admission and dress guidance at each temple. Cover shoulders and knees for temple visits."}
         ]'::jsonb, 230),
        ('doi-inthanon-national-park', 'Doi Inthanon National Park', 'Chiang Mai · Chom Thong District', 'Full day', 'Mountain Nature, Waterfalls & Hiking',
         'Explore Thailand’s highest mountain, where forest boardwalks and cascades offer a cooler contrast to Chiang Mai city.',
         'Stops on the mountain have different terrain and climates. The upper forest can feel cool and misty, while lower waterfalls display the force of streams descending the slopes. The twin royal pagodas are another distinct stop, with landscaped grounds and valley views when clouds lift.

Allow time between sites because the park covers a long mountain road. Select trails according to the season and your group’s pace.',
         ARRAY['Thailand’s highest summit', 'Ang Ka forest boardwalk', 'Twin royal pagodas', 'Wachirathan Waterfall'],
         '[
            {"title": "Summit forest walk", "text": "Explore the short Ang Ka boardwalk when open and bring a warm layer."},
            {"title": "Waterfall and pagoda circuit", "text": "Choose a lower waterfall and the pagoda grounds as separate stops."}
         ]'::jsonb,
         '[
            {"question": "Do I need a guide for Kew Mae Pan?", "answer": "Check the current trail rules. Kew Mae Pan operates seasonally and normally requires a local guide."},
            {"question": "Is it cold at the summit?", "answer": "It can be noticeably cooler and wetter than Chiang Mai city. Pack a warm layer and rain protection."}
         ]'::jsonb, 240),
        ('wat-rong-khun', 'White Temple (Wat Rong Khun)', 'Chiang Rai · Pa O Don Chai', '1–1.5 hours', 'Contemporary Buddhist Art & Architecture',
         'Explore Chalermchai Kositpipat’s striking white temple, where mirrored details and symbolic sculpture turn a short walk into a visual story.',
         'Wat Rong Khun’s bright white surfaces catch the light through pieces of mirrored glass. The approach bridge and sculpted hands lead to the central building, with details intended to be read as part of the artist’s interpretation of Buddhist ideas.

Take time outside to see how the building and its reflection change with the angle and light. Follow signs about access and photography inside.',
         ARRAY['White and mirrored exterior', 'Symbolic approach bridge', 'Contemporary Buddhist sculpture', 'Reflecting pools'],
         '[
            {"title": "Architecture walk", "text": "Follow the visitor circuit and look closely at the sculptural scenes beside the bridge."},
            {"title": "Exterior photography", "text": "Compare wide views across the water with close-ups of the mirrored ornament."}
         ]'::jsonb,
         '[
            {"question": "Can I take photos inside?", "answer": "Follow the posted rules in each building. Plan to take your main photos outdoors."},
            {"question": "Is the White Temple in Chiang Rai city centre?", "answer": "It is south of the city. Allow road transfer time and pair it with another Chiang Rai stop if convenient."}
         ]'::jsonb, 250),
        ('golden-triangle-chiang-saen', 'Golden Triangle at Chiang Saen', 'Chiang Rai · Sop Ruak', '2–3 hours', 'River Landscapes & Border History',
         'Look across the meeting of the Ruak and Mekong rivers toward Laos and Myanmar from northern Thailand.',
         'From the Thai bank, the river confluence makes the geography of the Golden Triangle visible. The waterfront and hill viewpoints show different angles over the water, while a separate museum visit can add historical context about the region’s trade and opium history.

Visitors can stay on the Thai side for the full sightseeing stop. Check the route and formalities before booking any boat that crosses a border.',
         ARRAY['Ruak–Mekong confluence', 'Views toward Laos and Myanmar', 'Riverside viewpoints', 'Regional history museums'],
         '[
            {"title": "Confluence viewpoint walk", "text": "Compare the view from the riverbank with a higher viewpoint nearby."},
            {"title": "History museum visit", "text": "Pair the waterfront with a visit to the Hall of Opium if it is open."}
         ]'::jsonb,
         '[
            {"question": "Do I need a passport for the Thai viewpoint?", "answer": "A cross-border trip is separate from viewing the rivers from Thailand. Confirm document requirements before booking any boat."},
            {"question": "Can I combine it with the White Temple?", "answer": "Yes, but the sites are well apart. Allow a full day to avoid rushing the road journey."}
         ]'::jsonb, 260),
        ('bo-phut-fishermans-village', 'Bo Phut Fisherman’s Village', 'Surat Thani · Koh Samui', '2–3 hours', 'Coastal Walks, Dining & Markets',
         'Walk past old shophouses and seafront dining spots in one of Koh Samui’s most recognisable coastal neighbourhoods.',
         'Bo Phut’s waterfront street retains narrow-fronted buildings from earlier trading days. Today it blends shops, places to eat and views across the bay. The atmosphere shifts from a quieter daylight walk to a much busier promenade when the market is running.

A visit works well as a relaxed afternoon or evening stop after time elsewhere on the island.',
         ARRAY['Historic shophouses', 'Bo Phut waterfront', 'Coastal dining', 'Walking street market'],
         '[
            {"title": "Waterfront walk", "text": "Follow the coastal street and stop for an open view of the bay."},
            {"title": "Market browsing", "text": "Explore the market if it is scheduled on the day you visit."}
         ]'::jsonb,
         '[
            {"question": "When is the walking street market?", "answer": "Check the current market days before choosing your evening. The schedule can change."},
            {"question": "Is it close to the airport?", "answer": "It is on Samui’s north coast within road-transfer distance. Allow time for local traffic."}
         ]'::jsonb, 270),
        ('ang-thong-marine-park', 'Ang Thong Marine National Park', 'Surat Thani · Gulf of Thailand', 'Full day by boat', 'Marine Park, Kayaking & Island Views',
         'Cruise between forested limestone islands, with viewpoints, beaches and sheltered paddling stops on suitable routes.',
         'Ang Thong’s islands rise from the Gulf of Thailand in a chain of cliffs, coves and narrow channels. Depending on the boat route, a visit can include the viewpoint on Ko Wua Talap or the enclosed saltwater lagoon on Ko Mae Ko.

The routes involve boat transfers and, at some viewpoints, steep stairs or slopes. Pick an itinerary that suits your group’s mobility and the day’s sea conditions.',
         ARRAY['Limestone archipelago', 'Ko Wua Talap viewpoint', 'Ko Mae Ko lagoon', 'Sheltered island coves'],
         '[
            {"title": "Sea kayaking", "text": "Choose a trip with guided paddling if sea and park conditions permit."},
            {"title": "Island viewpoint hike", "text": "Walk the designated trail when open and allow time for the steep return."}
         ]'::jsonb,
         '[
            {"question": "Can I visit from Koh Samui?", "answer": "Day trips run from Samui when conditions and park access allow. Confirm your pier and return time."},
            {"question": "Does every tour include the lagoon and kayaking?", "answer": "No. Confirm exact island stops, activities and park fees before booking."}
         ]'::jsonb, 280),
        ('koh-tao-and-nang-yuan', 'Koh Tao and Koh Nang Yuan', 'Surat Thani · Gulf of Thailand', 'Full day by boat or longer on Koh Tao', 'Snorkelling, Diving & Island Viewpoints',
         'Explore a Gulf island known for diving and the joined islets and sandbar of nearby Koh Nang Yuan.',
         'Koh Tao has bays where visitors can try a snorkelling trip or arrange training with a dive centre. Nearby Nang Yuan is a distinct stop, with sandy links and a hilltop view of the islets if the trail is open.

Ferry travel and the boat between sites take time. An overnight stay on Koh Tao can leave more flexibility for water conditions or a diving course.',
         ARRAY['Koh Tao reef bays', 'Nang Yuan sandbar', 'Island viewpoint', 'Dive training sites'],
         '[
            {"title": "Snorkelling excursion", "text": "Choose a route that matches your swimming ability and the day’s sea conditions."},
            {"title": "Guided scuba diving", "text": "Book a suitable introductory or certified dive with a qualified operator."}
         ]'::jsonb,
         '[
            {"question": "Do I need a diving certificate?", "answer": "Snorkelling does not require certification. For scuba, ask the dive centre about supervised introductory dives or certificate requirements."},
            {"question": "Can I visit Nang Yuan separately?", "answer": "Yes. Confirm boat transfer, island admission and visitor rules before leaving Koh Tao."}
         ]'::jsonb, 290),
        ('khao-sok-and-cheow-lan-lake', 'Khao Sok and Cheow Lan Lake', 'Surat Thani · Khao Sok National Park', 'Full day for the lake', 'Rainforest, Lake Cruises & Kayaking',
         'Travel by boat across a vast reservoir framed by forest and steep limestone formations.',
         'Cheow Lan Lake winds between tall limestone formations and forested shores. The view changes as longtail boats move from broad water into narrow inlets. Some routes include a paddle or a guided walk, depending on the landing, water conditions and season.

The lake and the national park’s main village access are separate. Decide which area you want to visit before arranging transport.',
         ARRAY['Cheow Lan reservoir', 'Limestone karst scenery', 'Forested inlets', 'Longtail boat approach'],
         '[
            {"title": "Longtail boat cruise", "text": "Set out from the lake pier and visit permitted viewpoints or landings."},
            {"title": "Guided paddle or forest walk", "text": "Ask which options suit the day’s weather and your group’s ability."}
         ]'::jsonb,
         '[
            {"question": "Is the lake reached from Khao Sok village?", "answer": "Lake boats normally depart from the Ratchaprapha Dam area. Confirm your pier rather than assuming the village entrance is the pickup."},
            {"question": "Do I need to stay overnight to see the lake?", "answer": "A day trip can cover the main scenery. Allow a separate day if you also want to explore trails near the village."}
         ]'::jsonb, 300),
        ('hua-hin-beach', 'Hua Hin Beach', 'Prachuap Khiri Khan · Hua Hin', '2–4 hours', 'Beach Leisure & Coastal Walks',
         'Take an easy walk along Hua Hin’s long shoreline, with views towards Khao Takiab at the southern end.',
         'Hua Hin’s coast changes with the tide. At lower water, there is room for a longer beach walk, while at higher water the sand can narrow around some access points. Khao Takiab provides a recognisable headland in the distance.

Plan a short beach visit on its own or continue into town for food and a view of the historic railway precinct.',
         ARRAY['Long sandy shoreline', 'Gulf of Thailand views', 'Khao Takiab backdrop', 'Town-centre access'],
         '[
            {"title": "Beach walk", "text": "Plan the walk around the tide and choose a public access point near your preferred stretch."},
            {"title": "Seafront break", "text": "Pause on the beachfront or continue into town for a meal."}
         ]'::jsonb,
         '[
            {"question": "Can I swim at Hua Hin Beach?", "answer": "Follow local beach conditions and signs. Tides, waves and jellyfish advisories can affect swimming."},
            {"question": "What should I combine with the beach?", "answer": "Choose the town centre or Khao Takiab based on the part of the beach you visit."}
         ]'::jsonb, 310),
        ('hat-yai-municipal-park', 'Hat Yai Municipal Park', 'Songkhla · Hat Yai', '2–3 hours', 'Hilltop Views & Cultural Sightseeing',
         'Climb above southern Thailand’s busy trading city to see hilltop shrines and panoramic views over Hat Yai.',
         'Hat Yai Municipal Park spreads across landscaped ground and wooded slopes. The hilltop shrine area offers a wide view over the city, while the lower park provides spaces for a shorter, gentler walk.

The hillside stops are spread out and exposed in places. Allow time for the road between them and check whether any planned transport is operating.',
         ARRAY['Hilltop Buddha image', 'Hat Yai skyline', 'Landscaped park grounds', 'Hillside shrines'],
         '[
            {"title": "Hilltop viewpoint visit", "text": "Visit the shrine area and look for clear views over the city."},
            {"title": "Lower park stroll", "text": "Walk a shorter circuit among the landscaped parts of the park."}
         ]'::jsonb,
         '[
            {"question": "Can I rely on the cable car?", "answer": "Check its current operation before visiting and keep a road-transfer option for the hills."},
            {"question": "Is the park in central Hat Yai?", "answer": "It is outside the central market district. Allow a separate road transfer."}
         ]'::jsonb, 320),
        ('songkhla-old-town-and-samila', 'Songkhla Old Town and Samila Beach', 'Songkhla · Mueang Songkhla', 'Half day', 'Shophouse Heritage & Beach Sightseeing',
         'Pair Songkhla’s mural-lined old streets with an open view of the Gulf at Samila Beach.',
         'The old town’s shophouses and trading streets face the lake side of the city, while Samila opens onto the Gulf. Walk through the old commercial district first to see painted walls and traditional shopfronts, then head to the beachfront for the sea breeze and the Golden Mermaid landmark.

The two areas reward different amounts of time. Leave space for a street-food stop or a short beachfront walk according to the weather.',
         ARRAY['Old Town shophouses', 'Street murals', 'Samila Beach', 'Golden Mermaid sculpture'],
         '[
            {"title": "Old Town walking loop", "text": "Explore the heritage streets and look for murals between the shopfronts."},
            {"title": "Samila beachfront walk", "text": "Visit the Golden Mermaid and view the offshore islands from the beach."}
         ]'::jsonb,
         '[
            {"question": "Is Songkhla Old Town the same as central Hat Yai?", "answer": "They are separate urban areas. Allow road travel from Hat Yai to coastal Songkhla."},
            {"question": "Is Samila best treated as a swimming stop?", "answer": "Plan for sightseeing and use the water only when local signs and conditions permit."}
         ]'::jsonb, 330),
        ('khao-yai-national-park', 'Khao Yai National Park', 'Nakhon Ratchasima · Pak Chong entrance area', 'Full day', 'Forest Trails, Waterfalls & Wildlife',
         'Follow forest roads and marked trails through one of Thailand’s principal national parks.',
         'Khao Yai combines forest, grasslands and streams across a large area. Haew Suwat Waterfall and roadside viewpoints make good stops when accessible, while a guided forest walk offers more time to look for birds and signs of wildlife.

Allow time for the road between stops. Animal sightings vary, and trails and waterfalls may close when conditions change.',
         ARRAY['Haew Suwat Waterfall', 'Forest and grassland habitats', 'Scenic park roads', 'Wildlife viewing opportunities'],
         '[
            {"title": "Guided forest walk", "text": "Choose a trail suited to your pace and check whether a guide is required."},
            {"title": "Waterfall and viewpoint circuit", "text": "Visit open stops by road and keep to marked observation areas."}
         ]'::jsonb,
         '[
            {"question": "Will I see wild elephants?", "answer": "Sightings are possible but never guaranteed. Keep your distance and follow ranger instructions."},
            {"question": "Can I get around the park without a vehicle?", "answer": "Stops are spread out. Arrange suitable transport or a guided itinerary before visiting."}
         ]'::jsonb, 340),
        ('sukhothai-historical-park', 'Sukhothai Historical Park', 'Sukhothai · Mueang Kao', 'Half day', 'UNESCO Heritage & Cycling',
         'Cycle or walk among ponds, brick sanctuaries and stone Buddha images in the former Sukhothai capital.',
         'Inside the central zone, ruins and lotus ponds give space to see how temples were laid out. Wat Mahathat forms the main architectural focus, while separate areas such as Wat Si Chum reveal different styles and settings beyond the centre.

Take the park in zones rather than rushing the full extent. Morning light and cooler conditions can make the open grounds easier to explore.',
         ARRAY['Wat Mahathat', 'Historic ponds', 'Wat Si Chum’s seated Buddha', 'UNESCO heritage landscape'],
         '[
            {"title": "Historic park cycling", "text": "Rent a bicycle if available and follow routes permitted in the park."},
            {"title": "Temple zone walk", "text": "Focus on the central temples and leave extra time for any outlying zone."}
         ]'::jsonb,
         '[
            {"question": "Can I walk the park instead of cycling?", "answer": "Yes. Walking works well for the central zone. Allow additional time or transport to the outlying ruins."},
            {"question": "Does one entrance ticket cover everything?", "answer": "Check the current ticket arrangements for each zone before setting your route."}
         ]'::jsonb, 350)
)
INSERT INTO tours (
    slug, title, headline, card_image, location, package_type, duration, activity_type,
    overview, highlights, presentation, faqs, is_featured, is_published, sort_order
)
SELECT
    attraction.slug, attraction.title, attraction.title, '', 'Thailand', 'individual',
    attraction.duration, attraction.category, attraction.overview, attraction.highlights,
    jsonb_build_object(
        'summary', attraction.summary,
        'activities', attraction.activities,
        'travel_info', jsonb_build_array(
            jsonb_build_object('label', 'Area', 'value', attraction.area),
            jsonb_build_object('label', 'Suggested visit', 'value', attraction.duration)
        )
    ),
    attraction.faqs, FALSE, FALSE, attraction.sort_order
FROM attractions AS attraction
WHERE NOT EXISTS (
    SELECT 1
    FROM tours AS existing
    WHERE lower(btrim(existing.location)) = 'thailand'
      AND regexp_replace(lower(existing.title), '[^a-z0-9]+', '', 'g') =
          regexp_replace(lower(attraction.title), '[^a-z0-9]+', '', 'g')
)
ON CONFLICT (slug) DO NOTHING;
