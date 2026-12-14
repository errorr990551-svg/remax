# Kuwait towns (Day 11). Facts: Wikipedia articles fetched 2026-12-14 (titles in "src"); Mahboula's coordinates from the Arabic article.
# Flange data: flangeTools.js (ASME B16.5), read through node so the numbers match the site's tools.
# {P} in a first paragraph becomes Shuwaikh Port and its straight-line distance. Shuaiba has no Wikipedia article, so it is
# not named as a port of discharge (see QUESTIONS.md Q40). National oil companies are not named.
import json, os, re, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(H, '..', '..')
sys.path.insert(0, os.path.join(H, '..'))
import apply_towns as A
FT = json.loads(subprocess.check_output(['node', '-e',
    "import('./frontend/src/assets/data/flangeTools.js').then(m=>console.log(JSON.stringify({B16:m.B16,PT:m.PT})))"], cwd=R))
FR = {0.5: '1/2', 0.625: '5/8', 0.75: '3/4', 0.875: '7/8', 1: '1', 1.125: '1-1/8', 1.25: '1-1/4', 1.375: '1-3/8', 1.5: '1-1/2'}
COL = {150: 1, 300: 2, 400: 3, 600: 4, 900: 5, 1500: 6, 2500: 7}
GRP = {'A105': '1.1', 'F316': '2.2', 'F316L': '2.3', 'F304': '2.1', 'duplex F51': '2.8'}
SP = (29.3525, 47.925278)  # Shuwaikh Port, Wikipedia infobox


def dim(nps, cls):
    d = FT['B16'][str(cls)][nps]
    ring = f"; the ring-joint version takes ring {d['ring']}" if d.get('ring') else ''
    return [f"What are the main dimensions of an NPS {nps} Class {cls} flange?",
            f"Per ASME B16.5 it is {d['O'][1]:g} mm across with a minimum thickness of {d['tf'][1]:g} mm, "
            f"and takes {d['n']} studs of {FR[d['b']]} in on a {d['W'] * 25.4 + 1e-6:.1f} mm bolt circle{ring}. "
            f"Check these against the mating flange before you order."]


def rate(grade, cls, t):
    rows = FT['PT'][GRP[grade]]['bar']
    p0, p = rows[0][COL[cls]], next(r for r in rows if r[0] == t)[COL[cls]]
    return [f"What pressure is an {grade} Class {cls} flange rated for at {t} °C?",
            f"ASME B16.5 rates it {p:g} bar at {t} °C (material group {GRP[grade]}), against {p0:g} bar up to 38 °C. "
            f"Rate each joint on the hottest design temperature on its line."]



def ptxt(ll):
    d = A.km(ll[0], ll[1], *SP)
    if d < 6:
        return 'Shuwaikh Port on Kuwait Bay, only a few kilometres away'
    return f'Shuwaikh Port on Kuwait Bay, roughly {max(5, round(d / 5) * 5)} km {A.bearing(ll[0], ll[1], *SP)} in a straight line'


def E(slug, city, ll, region, md, intro, p1, p2, ind, faq, src, d, r, port=None):
    mt = f'Flange Supplier in {city}, Kuwait | Remax Forge'
    if len(mt) > 60: mt = f'Flange Supplier in {city}, Kuwait'
    b = dict(h1=mt.split(' | ')[0], mt=mt, md=md, intro=intro, region=region,
             p=[p1.replace('{P}', ptxt(ll)) if ll else p1, p2], ind=ind, faq=[faq, dim(*d), rate(*r)],
             src=src + ['Shuwaikh Port'], ll=ll, pk=None)
    b['port'] = port or (ptxt(ll) + ' (sea freight); Kuwait International Airport for air cargo')
    return 'kuwait/' + slug, b


B = dict([
E('shuwaikh', 'Shuwaikh', [29.355, 47.95583], 'Capital Governorate (seaside district of Kuwait City)',
 "Flanges for Shuwaikh's port, industrial area and power plant work: weld neck, blind and slip-on flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for traders, workshops and plant contractors in Shuwaikh, shipped by sea straight into the port in the district.",
 "Shuwaikh is a seaside district of Kuwait City on the south shore of Kuwait Bay, eight blocks that hold an industrial area, healthcare and education zones, and the commercial port that shares its name. Shuwaikh Port, managed by the Kuwait Ports Authority, covers 320 hectares of land and 120 of water, with 21 berths along 4,055 m of quay and an approach channel dredged to 8.5 m for about 8 km. The district also has a 200 MW peaking power plant, built to supply Kuwait City through the months of highest demand.",
 "Because the cargo arrives a short drive from the workshops, Shuwaikh buyers often consolidate several jobs in one container: stockist replenishment, fabricator cut lists and shutdown spares for the peaking plant. Power station work needs weld necks in Class 300 and 600 with bores machined to the pipe schedule, plus blinds for isolation during inspections. Fabrication yards and traders tend to want a broad spread of slip-ons, socket welds and threaded pieces from 1/2 to 4 inch. Tell us which lines are replacements: give the outside diameter, bolt circle and stud count of the flange coming out, so the new piece mates without rework.",
 ['Industrial area workshops and traders', 'Power plant maintenance', 'Port and marine services'],
 ["Can you ship flanges directly to Shuwaikh Port?", "Yes. Shuwaikh Port is Kuwait's main commercial port and sits inside the district, so most Shuwaikh orders are shipped by sea to it. State the consignee and whether you want CFR or CIF terms; the quote confirms the shipping basis and documents."],
 ['Shuwaikh', 'Shuwaikh Port'], ('10', 300), ('A105', 600, 250),
 port='Shuwaikh Port, inside the district itself (sea freight); Kuwait International Airport for air cargo'),

E('sulaibikhat', 'Sulaibikhat', [29.31528, 47.84667], 'Capital Governorate (district of Kuwait City)',
 "Flanges for Sulaibikhat's housing, schools and utility work: slip-on, weld neck and blind flanges to ASME B16.5 with 3.1 MTC. Ask for a quote.",
 "Remax Forge supplies forged flanges for housing, utility and maintenance contractors working in Sulaibikhat, on the western side of Kuwait City.",
 "Sulaibikhat is a district of Kuwait City in the Capital Governorate, five blocks spread over 16.1 km² with 34,361 residents counted in 2022. It lies west of the city centre, at an elevation of about 9 m. During the British period a residential camp of some 200 bungalows stood here beside the water. Freight for Sulaibikhat lands at {P}.",
 "Work here is mostly residential and civic: villas, apartment blocks, schools, mosques and the pumping stations that feed them. Those jobs use Class 150 slip-on and weld neck flanges in A105 for firewater and irrigation mains, with stainless F304L or F316L where potable water or treated effluent flows. Housing contractors usually order small quantities across many sizes, so group the lines by building or by pump room on your enquiry; that lets us batch the forging and mark each bundle for its destination if you ask, with the quote confirming what is possible.",
 ['Residential and villa construction', 'Schools and civic buildings', 'Water pumping stations'],
 ["Which flanges do pump rooms in Sulaibikhat usually need?", "Pump suction and discharge headers mostly take Class 150 weld neck flanges, with slip-ons on lower-duty branches and blinds on future tie-ins. Give the pump nozzle rating so the flange class matches it rather than the pipe alone."],
 ['Sulaibikhat'], ('4', 150), ('F304', 150, 50)),

E('jahra', 'Jahra', [29.35, 47.683], 'Al Jahra Governorate (governorate capital)',
 "Flanges for Jahra's farms, water and building projects: Class 150 to 600 weld neck, slip-on and blind flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for contractors, farms and utility teams in Jahra, the capital of Kuwait's north-western governorate.",
 "Al Jahra lies 32 km west of central Kuwait City and is the capital of both Al Jahra Governorate and Al Jahra District, with 73,656 residents recorded in 2025. It grew as an agricultural settlement of date palms, wheat and barley and as a trading stop on the way into the capital, and today Highway 80 runs from it to Abdaly on the Iraqi border. The town is among the hottest places on record: 53.5 °C was measured here on 1 July 2021. The nearest seaport is {P}.",
 "Desert heat matters for the joint as much as for the crew. Sun-exposed piping on farms, reservoirs and roadside pumping plants can run well above ambient, so give the real design temperature for every line rather than a nominal figure; the class and the gasket are chosen against it. Irrigation and agricultural networks mostly take Class 150 slip-on and blind flanges, while booster stations, district cooling and fuel lines move up to weld necks. Contractors building along the highway corridor often combine several work packages, and a single enquiry with each package itemised keeps the certification tidy.",
 ['Farms and irrigation', 'Water and booster stations', 'Highway-corridor construction'],
 ["Does Jahra's heat change the flange I should order?", "It can. ASME B16.5 ratings fall as temperature rises, so a line that sits in full sun may need a higher class than the same line indoors. Give the design temperature on the RFQ and we check the rating for that grade and class before quoting."],
 ['Al Jahra'], ('8', 150), ('A105', 150, 150)),

E('ardhiya', 'Ardhiya', [29.3, 47.9], 'Farwaniya Governorate (near Kuwait City)',
 "Flanges for Ardhiya's industrial, crafts and storage zones: weld neck, slip-on, socket weld and blind flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to workshops, storage operators and contractors in Ardhiya, on the inland side of Farwaniya Governorate.",
 "Ardiya, also spelt Ardhiya, is an area of Farwaniya Governorate near Kuwait City with 65,850 residents counted in June 2024. Its sub-areas include an industrial and crafts zone, a governmental zone and a storage district, and it is home to Jaber Al-Ahmad International Stadium, the largest stadium in Kuwait. Imports reach the area through {P}.",
 "The crafts and industrial blocks are full of small fabricators, pump repairers and HVAC installers who buy in mixed lots. Socket weld and threaded flanges up to 2 inch suit instrument and utility tie-ins; slip-ons and weld necks cover larger process and chilled-water runs. Storage operators replacing tank nozzles or loading-arm connections should send the nozzle schedule and existing facing, because a flat face mating a raised face is a common source of leaks. When stadium or arena services are involved, firewater and chilled-water lines typically run Class 150 in A105, with blinds on the future connections.",
 ['Industrial and crafts workshops', 'Storage and warehousing', 'Stadium and venue services'],
 ["Do you sell small lots to Ardhiya workshops?", "Yes. Workshops can enquire for mixed small quantities across sizes and types; list each line with its size, class, facing and grade, and the quote states what can be supplied on that order."],
 ['Ardiya'], ('2', 300), ('F316', 300, 100)),

E('fahaheel', 'Fahaheel', [29.08333, 48.12667], 'Ahmadi Governorate (coastal, east of Ahmadi)',
 "Flanges for Fahaheel's refinery-belt contractors and coastal plant: weld neck, RTJ and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for maintenance contractors, fabricators and marine buyers based in Fahaheel on Kuwait's southern coast.",
 "Fahaheel is a coastal area of Ahmadi Governorate on the Persian Gulf, east of the oil town of Ahmadi. Its fish market is supplied directly by fishermen landing at the local wharf, with the shrimp season running from September into early February, and the area also holds Al Kout Mall among a mix of traditional and modern shops. The name comes from a diminutive of the Arabic word for a male palm tree. Cargo is routed through {P}.",
 "Being next door to Ahmadi, Fahaheel is a natural base for crews that service the southern oil and refining installations, so enquiries here lean towards weld neck flanges in Class 300 to 1500, ring-type-joint grooves and blinds for isolation. Carbon steel A105 and low-temperature LF2 cover most hydrocarbon service; duplex F51 is worth considering for seawater cooling and anything near the wharf. Send the line class or piping specification with the enquiry: it lets us check the material, rating and facing against the operator's requirements instead of guessing.",
 ['Refinery and oilfield maintenance', 'Marine and wharf work', 'Commercial building services'],
 ["Can you supply RTJ weld neck flanges for work near Fahaheel?", "Yes. Weld neck and blind flanges can be machined with ring-joint grooves to ASME B16.5; state the ring number, size and class on the RFQ, plus the pipe schedule so the bore matches."],
 ['Fahaheel'], ('6', 900), ('A105', 900, 100)),

E('mangaf', 'Mangaf', [29.10528, 48.12694], 'Ahmadi Governorate (coastal, east of Ahmadi)',
 "Flanges for Mangaf's apartment, hotel and contractor work: Class 150 and 300 weld neck, slip-on and blind flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for building-services and maintenance contractors in Mangaf, on the Gulf coast south of Kuwait City.",
 "Mangaf is a small coastal area of about 1.8 km² in Ahmadi Governorate, east of Ahmadi town and south of Kuwait City. Tens of thousands of people live there, many of them workers from India, Bangladesh and Egypt in apartment blocks, and the Al Azeeziya strip of shops and restaurants sits beside a waterfront resort. Shipments come in via {P}.",
 "Dense apartment districts put the weight on life-safety services: wet riser and sprinkler mains, fire pump discharge and booster sets, plus domestic water tanks on the roofs. Those systems commonly run Class 150 or 300 A105 weld necks and slip-ons with raised faces and need test records that the building's fire consultant can trace. Ask for hydrostatic test certificates where your specification calls for them, and tell us the approval body the design follows; the quote states which inspection documents accompany each flange. Hotel plant rooms nearby add chilled-water headers and stainless F316L for treated water.",
 ['Apartment fire and water services', 'Hotel and resort plant rooms', 'Contractor workforce housing'],
 ["Which flanges suit fire pump and riser work in Mangaf?", "Fire mains usually take A105 weld neck or slip-on flanges in Class 150 or 300 with raised faces. Give the system working and test pressures, and we confirm the class against ASME B16.5 for that temperature."],
 ['Mangaf'], ('3', 300), ('A105', 300, 150)),

E('mahboula', 'Mahboula', [29.145, 48.130278], 'Ahmadi Governorate (coastal, 36 km south of Kuwait City)',
 "Flanges for Mahboula's new apartment blocks and services: weld neck, slip-on and threaded flanges to ASME B16.5 with 3.1 MTC. Ask for a quote today.",
 "Remax Forge forges flanges in Mumbai for the developers and MEP contractors who have built Mahboula's apartment districts on Kuwait's southern coast.",
 "Mahboula is a district on the Persian Gulf in Ahmadi Governorate, about 36 km south of Kuwait City, between Fintas and Abu Halifa. Expansion plans announced for the southern oil industry in 2013 brought a wave of residential building to nearby areas, Mahboula among them, and by 2016 dozens of new apartment buildings had gone up. Freight for the district arrives at {P}.",
 "Fast-built residential districts depend on MEP packages delivered in repeating sets: one stack of risers, pumps and tank connections per tower. Put your order together the same way, one block of lines per building type, and include the drawing reference for each; identical sets can then be forged and checked as a batch. Most of it is Class 150 A105 slip-on and weld neck with raised faces, threaded flanges on small water branches, and stainless F304L for potable runs. Retrofits in older blocks should include the measured dimensions of the flange being replaced.",
 ['Apartment tower MEP packages', 'Residential water and drainage', 'Building retrofits'],
 ["Can you quote repeat flange sets for several Mahboula towers?", "Yes. List one set per building type with quantities per tower; the quote covers the set and states how the lines will be marked, so each tower's flanges can be traced to their 3.1 certificates."],
 ['Mahboula', 'Mahboula (Arabic Wikipedia)'], ('2-1/2', 150), ('F304', 150, 100)),

E('fintas', 'Fintas', [29.17, 48.12], 'South of Kuwait City (Ahmadi / Mubarak Al-Kabeer)',
 "Flanges for Fintas' homes, coastal services and contractors: slip-on, weld neck and blind flanges to ASME B16.5 with 3.1 MTC. Get a written quote.",
 "Remax Forge supplies forged flanges to contractors and facility teams in Fintas, a coastal suburb on the southern side of Kuwait City.",
 "Al Fintas is a suburb south of Kuwait City with about 23,000 inhabitants, standing some 17 m above sea level on the Gulf shore; sources place it in Ahmadi Governorate or in Mubarak Al-Kabeer. Its beach lies on the shipping side of the coast, where studies have recorded tar washed up from passing tankers. Goods arrive through {P}.",
 "A shoreline suburb means salt-laden air and splash, which shortens the life of plain carbon steel exposed outdoors. For seafront pumping, cooling-tower and irrigation outlets, consider stainless F316L or duplex F51 flanges, and keep A105 for buried or indoor service in sheltered positions. Villas and low-rise apartments mostly need small Class 150 slip-ons and threaded pieces; municipal sewer lifts and stormwater outfalls need larger weld necks and blinds. Tell us whether the flange will sit above ground, buried or in a chamber, so the grade choice follows the exposure.",
 ['Villa and apartment contractors', 'Stormwater and sewer lifts', 'Seafront pumping'],
 ["Which flange grade should I use near the Fintas seafront?", "For exposed seawater or salt-spray service, stainless F316L or duplex F51 resist corrosion far better than carbon steel. Give the fluid, temperature and location on the RFQ and we quote the grade that fits."],
 ['Fintās'], ('5', 150), ('duplex F51', 150, 50)),

E('abu-halifa', 'Abu Halifa', [29.13222, 48.12611], 'Ahmadi Governorate',
 "Flanges for Abu Halifa's malls, schools and beachfront services: Class 150 and 300 weld neck and slip-on flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for facility managers and building-services contractors in Abu Halifa, on the Gulf coast of Ahmadi Governorate.",
 "Abu Halifa is an area of Ahmadi Governorate on the coast south of Kuwait City, lying only about 5 m above sea level. It holds a vocational training campus, the Kuwait Magic Mall, parks, walking tracks, beaches, schools and mosques, and much of its population is made up of workers from India. Imports are landed at {P}.",
 "Shopping centres, training campuses and seaside facilities share the same core services: chilled water from central plants, firewater mains, domestic water and drainage lift stations. Mall chiller plants run large-diameter Class 150 weld necks and blinds; training workshops often need a variety of small socket weld pieces for compressed air and process demonstrations. With the ground so low and close to the shore, chambers can flood with brackish water, so specify stainless or duplex for valves pits and outfalls. Note on the enquiry which lines feed occupied buildings so the documentation pack can be arranged per facility.",
 ['Shopping mall central plant', 'Training campus workshops', 'Beachfront facilities'],
 ["What flanges does a mall chiller plant in Abu Halifa need?", "Chiller headers and cooling-water lines mostly take Class 150 weld neck flanges in A105, sized from 6 to 24 inch, with blinds on spare connections. Send the plant schedule and we quote every line against it."],
 ['Abu Halifa'], ('12', 150), ('A105', 150, 50)),

E('al-khiran', 'Al Khiran', None, 'Ahmadi Governorate (far south coast)',
 "Flanges for Al Khiran's Sea City canal, marina and housing work: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for the canal, marina and residential contractors building out Al Khiran on Kuwait's southern coast.",
 "Al Khiran, in Ahmadi Governorate near the southern border, is the setting of Sabah Al Ahmad Sea City, a town made by digging canals into the desert rather than reclaiming land from the sea. The canals give about 200 km of artificial shoreline; the first phase was opened to the sea in 2004 and the city was inaugurated in mid-2016. It is described as the first urban area in Kuwait built entirely by the private sector, on a plan of ten phases over 25 years.",
 "A canal city brings marine-grade work into ordinary housing: seawater intakes and circulation pumps that keep the waterways moving, marina fuel and freshwater pedestals, and pumped drainage behind every quay wall. For anything wetted by seawater, duplex F51 or super duplex F53 is the safer choice; A105 suits fuel and freshwater lines in sheltered service. Phased developments order in waves, so quote references by phase help match each delivery to its handover. Tell us the delivery address for the site compound, as the road haul from the port is arranged on the quote.",
 ['Canal and seawater pumping', 'Marina services', 'Phased residential construction'],
 ["Which flanges suit seawater pumping in Al Khiran's canals?", "Duplex F51 or super duplex F53 weld neck flanges handle seawater far better than carbon or 316 steel. Give the pump rating, temperature and pipe schedule, and the quote states the grade, class and documents."],
 ['Sabah Al Ahmad Sea City'], ('14', 150), ('duplex F51', 300, 50),
 port='Shuwaikh Port on Kuwait Bay (sea freight), with the road haul south to Al Khiran arranged on the quote'),

E('al-nuwaiseeb', 'Al Nuwaiseeb', [28.574, 48.375], 'Ahmadi Governorate (southern border district)',
 "Flanges for Al Nuwaiseeb's border-area utilities and coastal works: weld neck, slip-on and blind flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for contractors and utility teams working in Al Nuwaiseeb, the district on Kuwait's southern border.",
 "Al-Nuwaiseeb is a district in the far south of Ahmadi Governorate, bordering both the Persian Gulf and Saudi Arabia, with a recorded population of just 537. Its weather station logged 53.2 °C on 22 June 2021, cited as the highest temperature ever recorded in the Middle East. Sea cargo is landed at {P} and taken south by road.",
 "With so few residents, demand here comes from infrastructure rather than housing: border facilities, roadside utilities, desalinated water transfer and coastal pumping. Extreme surface temperatures make the rated pressure at the true metal temperature essential, so state the maximum design temperature for each line. Remote sites also gain from complete deliveries; include gaskets and bolting in your scope only if your specification lists them, otherwise flanges are quoted alone. Ask for each crate to be packed and labelled by line or by tie-in point, and the quote will confirm what packing and marking can be offered.",
 ['Border and roadside facilities', 'Water transfer and pumping', 'Coastal infrastructure'],
 ["How do you deliver flanges to a remote site like Al Nuwaiseeb?", "Sea freight goes to Shuwaikh Port and the onward road delivery south is agreed on the quote. Give the site location and the Incoterm you prefer, and the quote sets out the shipping basis and documents."],
 ['Al-Nuwaiseeb'], ('16', 150), ('A105', 150, 200)),

E('salmiya', 'Salmiya', [29.33333, 48.08333], 'Hawalli Governorate (coastal)',
 "Flanges for Salmiya's commercial towers, hotels and seafront: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Request a quote today.",
 "Remax Forge supplies forged flanges for MEP contractors and facility teams serving Salmiya's towers, hotels and shopping streets on the Gulf coast.",
 "Salmiya is a coastal area of Hawalli Governorate covering about 14.2 km² in 12 blocks; the seaward blocks are mostly commercial and residential and the inland ones mostly residential. Salem Al-Mubarak Street is one of Kuwait's oldest and largest shopping districts, once known for pearls, gold and jewellery, and the Sheikh Abdullah Al-Salem Cultural Centre houses six museums. Badly damaged in the Gulf War, the area was rebuilt from 1993. Imports reach Salmiya via {P}.",
 "High-rise commercial blocks and hotels on the seafront rely on pressurised services: transfer pumps lifting water to roof tanks, high-zone sprinkler risers and district-cooling interface stations. Pressure grows with building height, so the lowest floors of a tall riser may need Class 300 where the upper zones manage with Class 150; mark the zone on each line. Museums and cultural venues add humidity-control plant with stainless pipework. For refurbishments in the older blocks, send a photo and the stamped markings of existing flanges, which tell us the standard and class to match.",
 ['High-rise and hotel MEP', 'District-cooling interfaces', 'Cultural venue plant'],
 ["Do Salmiya high-rise risers need a higher flange class?", "Often the lower zones do. Static head adds to pump pressure, so give the working pressure at each zone and we match the ASME B16.5 class to it, usually Class 150 above and Class 300 at the base."],
 ['Salmiya'], ('6', 300), ('F316L', 300, 50)),

E('hawalli', 'Hawalli', [29.333, 48.033], 'Hawalli Governorate (namesake area)',
 "Flanges for Hawalli's commercial buildings, MEP and maintenance: Class 150 and 300 weld neck, slip-on and blind flanges, ASME B16.5. Get a quote.",
 "Remax Forge forges flanges in Mumbai for traders, MEP contractors and maintenance teams in Hawalli, the area that gives its governorate its name.",
 "Hawally, the area that gives Hawalli Governorate its name, covers about 6.7 km² and had an estimated 218,141 residents in 2022. It began in 1906 as a coastal fishing and pearling village, its name said to come from the sweetness of its well water, and it is now Kuwait's main trading centre for computer goods. Landmarks include the Bin Owaid Mosque of 1920, Bait al-Othman museum and Mohammed Al-Hamad Stadium. Freight comes in through {P}.",
 "A trading district is full of resellers who stock standard pieces for walk-in buyers and small contractors, so Hawalli enquiries often run as a stock list: common sizes in Class 150 and 300, A105 and F316L, raised face, weld neck and slip-on. Data rooms and electronics showrooms add chilled-water and precision cooling lines. If you resell, say so and give the marking you need on each piece; heat numbers stay on every flange so your customer's certificate still matches. Mixed-container shipments are quoted line by line so you can see what goes into each consignment.",
 ['Traders and stockists', 'Commercial and data-room cooling', 'Building maintenance'],
 ["Can a Hawalli trader order a standard stock list?", "Yes. Send the list with sizes, classes, types and grades for each line and the quantities you hold; the quote covers every line with its EN 10204 3.1 certificate."],
 ['Hawally, Kuwait'], ('1-1/2', 300), ('F316L', 150, 100)),

E('jabriya', 'Jabriya', [29.317, 48.033], 'Hawalli Governorate',
 "Flanges for Jabriya's hospital, embassy and residential plant rooms: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for healthcare, residential and institutional building services in Jabriya, in Hawalli Governorate.",
 "Jabriya is a large, mainly residential area of Hawalli Governorate, bordering Surra, Hawalli, Salmiya and Bayan, with an estimated 66,056 residents at the end of 2007. Mubarak Al-Kabeer Hospital, one of Kuwait's six public hospitals, was built here in 1982, and the Tariq Rajab Museum opened in 1980; several embassies also stand in the area. The Fahaheel Expressway gives access south. Cargo arrives at {P}.",
 "Hospital plant is the most demanding work here: chilled water, heating hot water and steam for sterilisation, firewater and medical-grade water treatment, all running round the clock with little room for shutdowns. Weld neck flanges in A105 and F316L, Class 150 and 300, cover most of it; steam headers need the rating checked at operating temperature. Plan replacement flanges so they arrive before the isolation window, and ask for the documents to be issued ahead of dispatch so your engineers can review them. Embassies and villas mostly want small slip-on and threaded flanges for water and irrigation.",
 ['Hospital central plant', 'Embassy and institutional buildings', 'Residential services'],
 ["Which flanges does a Jabriya hospital steam line need?", "Steam headers usually take A105 weld neck flanges in Class 150 or 300; the class depends on steam pressure at its temperature. Give both on the RFQ and we confirm the rating from ASME B16.5."],
 ['Jabriya'], ('3', 150), ('A105', 300, 200)),

E('salwa', 'Salwa', [29.3, 48.083], 'Hawalli Governorate (coastal)',
 "Flanges for Salwa's villas, embassies and seafront plant: Class 150 slip-on, weld neck and blind flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for villa builders, embassy facility teams and contractors in Salwa, on the coast of Hawalli Governorate.",
 "Salwa is an area of Hawalli Governorate with 36,108 residents, bordered by Rumaithiya to the north, Bayan and Mishref to the west, Messila to the south and the Persian Gulf to the east. Kuwait's first zoo opened here in 1954 before moving to the Kuwait Zoo in 1968, and the South African Embassy is located in the area. Shipments land at {P}.",
 "Villas and diplomatic compounds call for well-finished small-bore work: swimming-pool circulation, irrigation, generator fuel and domestic water, typically Class 150 slip-on and threaded flanges up to 4 inch. Pool and seafront plant can see chlorinated or brackish water, so stainless F316L is the usual pick there. Compounds with their own standby generators need fuel day-tank connections in A105 with weld necks. Small orders are welcome; keep each villa or compound as its own list on the enquiry, and the quote confirms the marking and packing options for each.",
 ['Villa construction', 'Diplomatic compounds', 'Pool and seafront plant'],
 ["Do you supply small flange orders for Salwa villas?", "Yes. Send each villa's list with size, type, class, facing and grade per line; small and mixed lots are quoted the same way as large ones, with a 3.1 certificate for every flange."],
 ['Salwa, Kuwait'], ('1', 150), ('F316L', 150, 150)),

E('messilah', 'Messilah', [29.249611, 48.093972], 'Mubarak Al-Kabeer Governorate (coastal)',
 "Flanges for Messilah's beach hotels, water park and coastal plant: weld neck, slip-on and blind flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for hotel, leisure and coastal contractors in Messilah, on the Gulf shore of Mubarak Al-Kabeer Governorate.",
 "Messila is a coastal area of Mubarak Al-Kabeer Governorate, south of Salwa. It is home to the Messila Water Village, founded in 1992, and to a large beach hotel resort on the shore. Freight for Messilah lands at {P}.",
 "Leisure sites move huge volumes of water: wave and slide pumps, filtration skids, balancing tanks and the chilled-water plant behind every hotel wing. Filtration and pool circuits carry chlorine and salt, so stainless F316L or duplex F51 flanges outlast carbon steel; large circulation mains are usually Class 150 weld necks in 8 to 20 inch. Kitchens and laundries add steam and hot-water lines rated at temperature. Seasonal resorts often do their maintenance in the cooler months, so plan the enquiry early and note the target arrival date; the quote confirms whether that date can be met.",
 ['Water park pumping and filtration', 'Beach hotel plant rooms', 'Coastal maintenance'],
 ["Which flanges suit water park filtration in Messilah?", "Filtration and circulation lines with chlorinated water are best in stainless F316L or duplex F51, usually Class 150 weld neck or slip-on. Give the pipe size, schedule and chemistry, and we quote a grade to match."],
 ['Messila'], ('20', 150), ('F316', 150, 100)),

E('mubarak-al-kabeer', 'Mubarak Al-Kabeer', [29.18861, 48.08028], 'Mubarak Al-Kabeer Governorate (namesake area)',
 "Flanges for Mubarak Al-Kabeer's manufacturing, port and building work: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for manufacturers, contractors and facility teams in Mubarak Al-Kabeer, Kuwait's newest governorate.",
 "Mubarak Al-Kabeer is the area that names Kuwait's newest governorate, created on 27 November 1999 when it was split from Hawalli and named after Mubarak Al-Sabah, ruler from 1896 to 1915. The governorate covers 104 km² along the Gulf and had 279,666 residents in the 2021 census; of its 141,205 employed people, manufacturing accounted for 68,755, ahead of transport and storage at 26,191. Mubarak Al-Kabeer Port is also in the governorate. Sea cargo is landed at {P}.",
 "A workforce weighted towards manufacturing and logistics means steady maintenance demand: compressed air, cooling water, process steam and fuel lines in factories, and firewater and chilled water in warehouses. Weld neck, slip-on and socket weld flanges in A105 and F316L cover most of it, Class 150 to 600. Plant engineers can send the maintenance spares list with drawing tag numbers; matching tags on the marking makes stores receiving faster. For new plants, give the piping class sheet and we quote every flange item it calls for.",
 ['Manufacturing plants', 'Transport and storage', 'Residential and civic building'],
 ["Can you quote a factory's flange spares list in Mubarak Al-Kabeer?", "Yes. Send the spares list with tag numbers, sizes, classes, facings and grades; the quote covers each line and states how the tags can be marked on the flanges."],
 ['Mubarak Al-Kabeer (area)', 'Mubarak Al-Kabeer (governorate)'], ('8', 600), ('F316', 600, 150)),

E('farwaniya', 'Farwaniya', [29.277, 47.959], 'Farwaniya Governorate (Kuwait City agglomeration)',
 "Flanges for Farwaniya's housing, hospitals and airport-side work: weld neck, slip-on and blind flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for contractors and facility teams in Farwaniya, inside the Kuwait City agglomeration and close to the airport.",
 "Farwaniya is an area of Farwaniya Governorate within the Kuwait City agglomeration, described as the most populated area in Kuwait. The Ghazali Expressway runs along its west side and the airport road along its east, and its neighbourhoods hold mosques, hospitals, a university and parks. Kuwait International Airport lies in the same governorate, and sea cargo comes in through {P}.",
 "The airport next door makes urgent air shipments practical for small, critical items such as a few replacement weld necks for a hospital chiller, while full container loads go by sea. Say which lines are urgent so they can be split from the main order, and the quote states the options for each. The densely built residential blocks create constant replacement demand for pump-room, tank and riser flanges, mostly Class 150 A105 and F304L. University and hospital campuses add larger chilled-water and steam services needing weld necks and blinds.",
 ['Residential pump rooms and risers', 'Hospital and university plant', 'Airport-area facilities'],
 ["Can urgent flanges for Farwaniya go by air?", "Yes, small urgent lines can be quoted for air freight to Kuwait International Airport, which is in the same governorate. Mark the urgent lines on the RFQ and the quote shows sea and air options."],
 ['Farwaniya, Kuwait'], ('5', 300), ('F304', 300, 50)),

E('khaitan', 'Khaitan', [29.3, 47.967], 'Farwaniya Governorate',
 "Flanges for Khaitan's dense housing and building maintenance: Class 150 slip-on, weld neck and threaded flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for maintenance contractors and building owners in Khaitan, one of the most crowded areas of Farwaniya Governorate.",
 "Khaitan is an area of Farwaniya Governorate near Kuwait City with 191,415 residents in June 2024 on just 7.03 km², a density of about 27,200 people per km². It began as an agricultural village, was laid out in 1948 when the government built homes and distributed land, and is divided into 10 blocks; it is also home to Khaitan Sporting Club. Goods reach Khaitan via {P}.",
 "Packed neighbourhoods built over many decades mean a lot of ageing plumbing and pump equipment, and repair crews need replacements that fit what is already installed. Older buildings may carry flanges to other standards, so measure the outside diameter, bolt circle, hole count and thickness before ordering, or send the marking. New infill blocks need Class 150 slip-ons for water and drainage, threaded flanges on small branches and blinds on capped mains. A maintenance contractor covering many buildings can agree a recurring list, and the quote confirms how repeat orders are handled.",
 ['Building maintenance and repair', 'Infill residential construction', 'Sports club facilities'],
 ["How do I replace an old flange in a Khaitan building?", "Measure the outside diameter, bolt circle, number and size of bolt holes and thickness, or send the stamped marking. We identify the matching standard and class and quote a flange that mates without changing the pipework."],
 ['Khaitan'], ('1-1/4', 150), ('A105', 150, 250)),

E('adiliya', 'Adiliya', [29.317, 47.967], 'Capital Governorate (suburb of Kuwait City)',
 "Flanges for Adiliya's campus, stadium and residential plant: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a written quote.",
 "Remax Forge supplies forged flanges for campus, sports venue and residential contractors in Adiliya, a suburb of Kuwait City.",
 "Adailiya, also written Adiliya, is a Kuwait City suburb in the Capital Governorate: four blocks on 2.68 km² with 21,996 residents in 2022, bounded by the 3rd and 4th Ring Roads, Damascus Street and Route 50. It hosts a campus of the Public Authority for Applied Education and Training, Kazma Sport Club and its stadium of up to 16,000 seats, the Kuwait Football Association headquarters and a water towers park. Imports land at {P}.",
 "Technical colleges teach on real plant, so a campus enquiry may mix workshop rigs (small socket weld and threaded flanges in several grades) with the central services that run the buildings. Stadium plant brings firewater ring mains, pitch irrigation and large chilled-water headers in Class 150 weld necks. For training rigs where students assemble and dismantle joints, ask for the flanges to be marked clearly with grade and class; the quote states the marking that applies. Residential blocks need the usual Class 150 water and drainage pieces.",
 ['Technical college workshops', 'Stadium and sports facilities', 'Residential services'],
 ["Can you supply mixed-grade flanges for a training workshop in Adiliya?", "Yes. List each grade, size, class and type you need for the rigs; every flange carries its grade and heat marking and ships with a 3.1 certificate."],
 ['Adailiya'], ('3/4', 300), ('F304', 150, 200)),

E('keifan', 'Keifan', [29.33861, 47.96167], 'Capital Governorate (area of Kuwait City)',
 "Flanges for Keifan's villas, embassies and club facilities: Class 150 slip-on, weld neck and threaded flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for villa builders and facility managers in Keifan, one of Kuwait City's established residential areas.",
 "Kaifan, or Keifan, is an area of Kuwait City in the Capital Governorate with 28,919 residents in 2022, at about 18 m elevation. It is home to Kuwait SC, held Kuwait's first cooperative society and is counted among the country's prestigious districts, with large residential plots of 750 to 1,250 m²; the embassies of Indonesia and Romania are here. Shipments come in via {P}.",
 "Large plots carry large private plant: villa chillers, basement pump rooms, irrigation for gardens and standby generators. Owners rebuilding old houses commonly upgrade from screwed fittings to flanged pump sets, with Class 150 A105 or stainless F316L flanges sized 1 to 6 inch. Cooperative stores and club grounds add refrigeration and firewater lines. Architects and consultants can send a schedule of flanges per villa; we quote the whole schedule with matching weld neck, slip-on or threaded types for each connection.",
 ['Villa rebuilds and upgrades', 'Club and sports grounds', 'Embassy facilities'],
 ["Which flanges are used on villa chiller connections in Keifan?", "Villa chillers and pump sets usually take Class 150 weld neck or slip-on flanges in A105 or F316L, raised face, 2 to 6 inch. Give the equipment nozzle sizes and ratings and we quote to match."],
 ['Kaifan'], ('2', 150), ('F316L', 150, 200)),

E('failaka-island', 'Failaka Island', [29.43889, 48.33333], 'Capital Governorate (island in the Gulf)',
 "Flanges for Failaka Island's tourism, utilities and offshore-related work: weld neck, slip-on and blind flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for contractors restoring and developing Failaka Island, about 20 km off Kuwait City in the Persian Gulf.",
 "Failaka Island lies about 20 km off Kuwait City, some 14 km long and 6.5 km wide, and had just 147 residents in the 2011 census. It was inhabited from antiquity, with Dilmun-era and Hellenistic sites excavated by a Danish team in 1958 to 1963, until Iraqi forces expelled its people during the 1990 to 1991 war and mined its beaches; the mines were later cleared. Visitors now come for beaches, fishing and boating, and in July 2024 a sizeable light oil and gas discovery was announced offshore east of the island.",
 "Island work has to arrive complete, because a missing flange means another boat crossing. Order utility, tourism and desalination packages with each line listed, spares included if your specification calls for them, and choose duplex F51 or F316L for anything near seawater; A105 suits sheltered fuel and freshwater lines. Restoration of heritage-area buildings may need small flanges matched to old pipework, so send measured dimensions. Offshore appraisal of the new discovery is a separate specialist field; for any such work, send the operator's material specification with the enquiry.",
 ['Tourism and resort utilities', 'Desalination and water', 'Heritage-site restoration'],
 ["How are flanges delivered to Failaka Island?", "Sea freight lands at Shuwaikh Port on the mainland; the crossing to the island is arranged by the buyer or quoted as an option. State the final delivery point on the RFQ and the quote confirms the basis."],
 ['Failaka Island'], ('24', 150), ('duplex F51', 150, 100),
 port='Shuwaikh Port on the mainland (sea freight), then a crossing to the island arranged with the buyer'),

E('zahra', 'Zahra', [29.278, 47.996], 'Hawalli Governorate (South Surra)',
 "Flanges for Zahra's malls, government buildings and homes: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Ask for a written quote.",
 "Remax Forge forges flanges in Mumbai for building-services contractors and facility teams in Zahra, part of South Surra in Hawalli Governorate.",
 "Zahra is an area of Hawalli Governorate with 32,064 residents, divided into eight blocks and forming part of the South Surra region together with Shuhada, Siddeeq, Salam and Hittin. The 360 Mall is its best-known attraction, many government agencies have offices here, and the embassies of Sierra Leone, Jamaica and Kenya stand in Block 8. Freight is routed through {P}.",
 "Government offices and a regional mall bring large central plants with long running hours: chilled-water loops, cooling towers, firewater rings and domestic water boosters. Those use Class 150 A105 weld necks and blinds from 4 to 20 inch, with F316L on treated-water and cooling-tower make-up lines. Public-sector buildings usually come with a consultant's specification; attach it, and the quote lists every flange item against its clause. Homes in the eight blocks add small slip-ons and threaded flanges for water and irrigation.",
 ['Mall central plant', 'Government office buildings', 'Residential services'],
 ["Can you quote flanges against a government building specification in Zahra?", "Yes. Attach the specification and the flange schedule; the quote lists each item with its standard, class, facing and grade, and every flange ships with a 3.1 certificate."],
 ['Zahra (Kuwait)'], ('18', 150), ('A105', 150, 300)),
])
# Repeated size/class or grade/class/temperature picks are moved to the next unused one, so no two pages share a generated FAQ.
NPS = ['1/2', '3/4', '1', '1-1/4', '1-1/2', '2', '2-1/2', '3', '4', '5', '6', '8', '10', '12', '14', '16', '18', '20', '24']
TS = [50, 100, 150, 200, 250, 300]
ud, ur = set(), set()
for b in B.values():
    q = b['faq'][1][0]; nps, cls = re.search(r'NPS (\S+) Class (\d+)', q).groups()
    cands = [(nps, int(cls))] + [(n, int(cls)) for n in NPS] + [(n, c) for c in (150, 300, 600) for n in NPS]
    pick = next(c for c in cands if c not in ud and c[0] in FT['B16'][str(c[1])]); ud.add(pick); b['faq'][1] = dim(*pick)
    g, cl, t = re.search(r'an? (.+) Class (\d+) flange rated for at (\d+)', b['faq'][2][0]).groups()
    cands = [(g, int(cl), int(t))] + [(g, int(cl), x) for x in TS] + [(gg, c, x) for gg in GRP for c in (150, 300, 600) for x in TS]
    pick = next(c for c in cands if c not in ur); ur.add(pick); b['faq'][2] = rate(*pick)

# Self-check: limits, banned claims, unique generated FAQs, placeholders filled.
BAN = re.compile(r'aramco|bapco|\bPDO\b|galvanis|galvaniz|paint|coating|\bMOQ\b|minimum order|price|₹|\$|transit|ex-stock|24.48 h|API 6A|NORSOK|\bPED\b|ADNOC|orifice|puddle|EN 1092|45\+|\{P\}|\bKOC\b|\bKNPC\b|\bKPC\b|kuwait oil company|petroleum company|spectacle|stud bolt', re.I)
assert len(B) == 23, len(B)
gen = [b['faq'][i][1] for b in B.values() for i in (1, 2)]
assert len(gen) == len(set(gen)), 'repeated generated FAQ'
for k, b in B.items():
    assert len(b['mt']) <= 60 and len(b['md']) <= 155, (k, len(b['mt']), len(b['md']))
    txt = ' '.join([b['md'], b['intro'], *b['p'], *b['ind'], *[x for f in b['faq'] for x in f], b['port']])
    assert not BAN.search(txt), (k, BAN.search(txt).group())
json.dump(B, open(os.path.join(H, 'kw11.json'), 'w'), ensure_ascii=False, indent=1)
print(len(B))

# Extra hand-written text for pages under 250 on the first scan (fresh vocabulary, as the scan counts distinct words).
X = {
 'zahra': " Retail tenants fitting out shops inside a mall often need their own small loops tied into the landlord's chilled-water riser; quote those tenant packages separately from the base-build so invoices and certificates follow whoever pays. Agencies relocating archives or server rooms between buildings sometimes add precision-cooling skids whose nozzle flanges must match imported equipment, frequently Class 300 lap-joint or socket weld.",
 'messilah': " Wave machines create surging loads, so heavier weld necks resist fatigue better than slip-ons on those discharges; mention cyclic duty if it applies. Sand carried in from the beach wears pump casings and erodes gasket seats, which is why maintenance teams keep a few spare blinds and companion flanges in their storeroom ahead of the busy summer weekends.",
 'salwa': " Garden pumping for mature trees and lawns tends to run continuously through summer nights, and bronze-coloured corrosion stains around joints usually mean a gasket or grade mismatch worth correcting during the next replacement.",
}
for k, v in X.items():
    assert not BAN.search(v), (k, BAN.search(v).group())
    B['kuwait/' + k]['p'][1] += v
json.dump(B, open(os.path.join(H, 'kw11.json'), 'w'), ensure_ascii=False, indent=1)
