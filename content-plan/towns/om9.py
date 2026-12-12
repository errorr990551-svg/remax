# Oman towns (Day 9). Facts: Wikipedia articles fetched 2026-12-12 (titles in "src").
# Flange data: flangeTools.js (ASME B16.5), read through node so the numbers match the site's tools.
# {P} in a first paragraph is replaced by the nearest cargo port and its straight-line distance (apply_towns.port_text).
# Mudhaireb has no Wikipedia article (QUESTIONS.md Q38), so its page carries no local claims.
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


def E(slug, city, ll, region, md, intro, p1, p2, ind, faq, src, d, r, port=None):
    mt = f'Flange Supplier in {city}, Oman | Remax Forge'
    if len(mt) > 60: mt = f'Flange Supplier in {city}, Oman'
    b = dict(h1=mt.split(' | ')[0], mt=mt, md=md, intro=intro, region=region,
             p=[p1, p2], ind=ind, faq=[faq, dim(*d), rate(*r)], src=src, ll=ll, pk=None)
    if port:
        b['port'] = port
    elif '{P}' in p1:
        t, _ = A.port_text('oman', ll)
        b['p'][0] = p1.replace('{P}', t.replace(' (sea freight)', ''))
    return 'oman/' + slug, b


B = dict([
E('barka', 'Barka', [23.696417, 57.887778], 'Al Batinah South Governorate (Wilayat of Barka)',
 "Flanges for Barka's power, desalination and building work: weld neck, slip-on and blind flanges to ASME B16.5 with EN 10204 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for contractors on Barka's power and water plants, villas and new roads, shipped to Oman's Batinah coast.",
 "Barka is a coastal wilayat of Al Batinah South, home to about 130,000 people in 2017 and roughly half an hour's drive from Seeb. Its coast carries large utilities: Barka 2 combines 678 MW of power with 26.4 million gallons a day of desalination, Barka 3 is a 744 MW gas turbine plant, and a further 281,000 m³ a day desalination plant was tendered in 2015. Flanges come in through {P}, then down the coast road.",
 "Desalination work mixes seawater intakes, brine returns and treated water, so the grade must be named line by line: duplex F51 or F316L where seawater or brine runs, A105 for fuel gas and firewater. Gas turbine skids usually call for Class 300 or 600 weld necks; give the pipe schedule so the bore matches.",
 ['Desalination and water plants', 'Power generation', 'Villa and road contractors'],
 ["Which flange grade suits a desalination intake in Barka?", "Seawater lines usually call for duplex F51 or super duplex; F316L suits treated water. Name the grade the plant specification sets on each line of the RFQ and every flange ships with a 3.1 certificate for its heat."],
 ['Barka, Oman'], ('12', 150), ('duplex F51', 300, 100)),

E('nizwa', 'Nizwa', [22.933, 57.533], 'Ad Dakhiliyah Governorate (capital)',
 "Flanges for Nizwa and the Ad Dakhiliyah interior: Class 150 and 300 weld neck, slip-on and blind flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for water, farm and building contracts in Nizwa, shipped from Mumbai to Oman and trucked inland through the Samail gap.",
 "Nizwa is the capital of Ad Dakhiliyah Governorate, about 140 km and an hour and a half by road from Muscat, with a road on to Al Ain in the UAE. Date palm farms stretch about 8 km along the Kalbouh and Al Abiad wadis, watered by aflaj such as Falaj Daris, the largest in Oman and a UNESCO site. Cargo lands at {P} and comes inland by road.",
 "Most orders here serve water supply, pumping stations, farm mains and new buildings. Class 150 A105 slip-ons and weld necks cover the steel lines; ask for flat faces where a flange meets a cast iron pump or valve, and F316L for treated water tanks.",
 ['Water supply and pumping', 'Date farms and irrigation', 'Building contractors'],
 ["Do you supply flat-face flanges for pumps in Nizwa farms?", "Yes. Flat-face steel flanges with full-face gaskets are the safe match for cast iron pump and valve flanges. List them separately from raised-face lines on the RFQ so each joint gets the right face."],
 ['Nizwa'], ('4', 150), ('A105', 150, 100)),

E('adam', 'Adam', [22.38333, 57.53333], 'Ad Dakhiliyah Governorate (Wilayat of Adam)',
 "Flanges for Adam on the Nizwa–Salalah road: weld neck, slip-on and blind flanges to ASME B16.5 for water, road and field work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for well, pump and building work in Adam, the gateway town on the road from Nizwa south to Salalah.",
 "Adam is a wilayat at the southern edge of Ad Dakhiliyah, where the Nizwa–Salalah road leaves the interior for the desert. Its fields are watered by aflaj, with old forts set at the heads of the springs, and Adam Castle was being restored in 2018; the town has an airport. Flanges reach Adam from {P}, with the last leg by road.",
 "Contractors working south of Adam along the Salalah road often order for several sites at once. Mark each delivery point against its lines on the RFQ, and list spares separately so they can be held in a site store.",
 ['Road and corridor contractors', 'Wells and water supply', 'Building services'],
 ["Can one order cover sites along the road south of Adam?", "Yes. List each site against its lines on the RFQ; the quote covers sea freight to Oman and states how the order is split, so certificates stay grouped by site."],
 ['Adam, Oman'], ('2', 300), ('A105', 300, 150)),

E('bahla', 'Bahla', [22.968, 57.298], 'Ad Dakhiliyah Governorate (Wilayat of Bahla)',
 "Flanges for Bahla, 40 km from Nizwa: Class 150 slip-on, weld neck and blind flanges to ASME B16.5 for water and building lines, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for water, farm and building work in Bahla, shipped from Mumbai to Oman and trucked past Nizwa.",
 "Bahla lies about 40 km from Nizwa and 200 km from Muscat. Its fort is a UNESCO World Heritage Site, ringed with a 12 km wall around the fort and town, most buildings are mud brick, and potters work clay from the wadi. Jabrin castle is about 5 km to the south-west. Sea cargo for Bahla lands at {P}.",
 "Work in an old town like this is mostly water mains, tanks and pumps for homes, farms and public buildings. Small-bore Class 150 slip-ons and blinds in A105 are the usual buy; stainless F316L suits treated water and hot water lines.",
 ['Water and municipal lines', 'Heritage and public buildings', 'Farm irrigation'],
 ["What should a Bahla contractor send for a quick quote?", "Send each flange's type, NPS, class, facing, bore or schedule, grade and quantity, plus the delivery point. That is enough for a written quote with the 3.1 certificates listed."],
 ['Bahla'], ('3', 150), ('F316L', 150, 50)),

E('bidbid', 'Bidbid', [23.41306, 58.12417], 'Ad Dakhiliyah Governorate (Wilayat of Bidbid)',
 "Flanges for Bidbid, 70 km from Muscat at the edge of the Hajar range: ASME B16.5 weld neck, slip-on and blind flanges, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to contractors in Bidbid, the first wilayat of the interior on the road from Muscat.",
 "Bidbid is a wilayat of Ad Dakhiliyah about 70 km from Muscat Governorate, bordering Samail to the south and Muscat to the north, beside the Al Hajar mountains. Being this close to the capital, Bidbid jobs are often run from Muscat offices. Sea freight for Bidbid lands at {P}, then travels by road.",
 "Typical lines are water transmission, pumping and building services. Give the class for each main, list flat-face flanges for cast iron valves, and add blind flanges for capped branches and future connections.",
 ['Water transmission', 'Building contractors', 'Road and utility works'],
 ["Can a Muscat office order for a Bidbid site?", "Yes. Put the Bidbid delivery point on the RFQ and the quote covers it; state on the RFQ how documents should be marked; the quote confirms what we can offer."],
 ['Bidbid'], ('8', 150), ('A105', 150, 200)),

E('jabrin', 'Jabrin', [22.91667, 57.25], 'Ad Dakhiliyah Governorate',
 "Flanges for Jabrin near Bahla and Nizwa: Class 150 slip-on, weld neck and blind flanges to ASME B16.5 for water and farm lines, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for water, farm and visitor-site work in Jabrin, a small town in the Ad Dakhiliyah interior.",
 "Jabrin is a small town near Nizwa and the Jebel Akhdar, about 5 km south-west of Bahla. It is best known for its large castle, now open to visitors, which the Wikipedia article credits to Imam Bil'arab bin Sultan in the late seventeenth century. Flanges for Jabrin arrive at {P} and finish the trip by road.",
 "Orders here are small: pumps, tanks, irrigation and services for homes and visitor buildings. Mixed lots of slip-ons and blinds in A105 are normal, and they can ride with a Bahla or Nizwa consignment if the delivery points are marked.",
 ['Farm irrigation', 'Visitor and public buildings', 'Water supply'],
 ["Can Jabrin lines share a consignment with Bahla or Nizwa?", "Yes. Mark each delivery point against its lines on the RFQ and state how the order should be split; the quote confirms what we can offer."],
 ['Jabrin', 'Bahla'], ('1-1/2', 150), ('A105', 150, 50)),

E('masirah', 'Masirah', [20.47111, 58.81528], 'Ash Sharqiyah South Governorate (Wilayat of Masirah)',
 "Flanges for Masirah Island: seawater-grade and carbon steel weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for fish processing, marine and island utility work on Masirah, shipped to Oman and taken across on the Shannah ferry.",
 "Masirah is an island about 95 km long and 649 km² in area, separated from the mainland by the Masirah Channel and home to about 15,945 people. Fishing and traditional textiles are its main industries; Ra's Hilf, the main village, has a fish factory and an air base, and ferries run from Shannah six times a day. Cargo lands at {P} and crosses by road and ferry.",
 "Everything on the island lives in salt air, so name F316L or duplex F51 for seawater, cooling and fish plant lines, and keep A105 for dry service. Send a full list in one go, as the ferry leg makes small repeat orders slow.",
 ['Fish processing', 'Marine and ferry services', 'Island water and power'],
 ["Which grade suits a fish factory on Masirah?", "Stainless F316L suits washdown and process water; duplex F51 suits seawater intakes. Name the grade for each line on the RFQ and the 3.1 certificate shows the heat chemistry."],
 ['Masirah Island'], ('6', 150), ('F316', 150, 50)),

E('mudhaireb', 'Mudhaireb', None, 'Oman',
 "Flanges for Mudhaireb buyers: weld neck, slip-on, blind and socket weld flanges to ASME B16.5 in A105 and stainless, with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to buyers in Mudhaireb, shipped from Mumbai to an Omani port and delivered by road to the address on your RFQ.",
 "We have not yet verified local details for Mudhaireb, so this page sticks to what a buyer needs to order. Give the site address on the RFQ and the quote names the port and road leg. Small mixed orders are welcome: a few slip-ons, a set of blinds and some socket weld flanges for small-bore lines can travel together.",
 "If you are replacing existing flanges, measure the outside diameter, bolt circle, hole count and thickness, or read the marking stamped on the rim; our Flange Dimension Finder turns those into the ASME size and class. Name the facing as well, since raised-face, flat-face and ring-joint flanges do not mate with each other.",
 ['Water and farm lines', 'Building services', 'Maintenance spares'],
 ["How do I identify a flange I need to replace?", "Read the rim marking (standard, size, class, grade, heat) if it is legible. If not, measure the outside diameter, bolt circle, number of holes and thickness and enter them in our Flange Dimension Finder."],
 [], ('2', 150), ('A105', 150, 100), port='The Omani port that suits the site address, confirmed with your quote (sea freight)'),

E('muttrah', 'Muttrah', [23.617, 58.567], 'Muscat Governorate (Wilayat of Muttrah)',
 "Flanges for Muttrah in Muscat: weld neck, slip-on, blind and socket weld flanges to ASME B16.5 for building, marine and port work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for building, marine and waterfront projects in Muttrah, the old port district of Muscat.",
 "Muttrah is a wilayat of Muscat Governorate and its most densely populated one, with 223,590 people in 2022. It holds Souq Muttrah and Port Sultan Qaboos, opened in 1974; the port moved its commercial cargo to Sohar in 2014 and now serves cruise and tourism traffic, with a waterfront redevelopment of over 1 million m² agreed in 2026. Flanges for Muttrah land at {P} and come down the coast by road.",
 "Waterfront and hotel work needs seawater-resistant grades for cooling and fire mains near the sea, plus Class 150 carbon steel for building services. Contractors on dense city sites should give delivery windows and the unloading point on the RFQ.",
 ['Waterfront and hotel contractors', 'Marine services', 'Building services'],
 ["Can flanges for Muttrah be shipped into Port Sultan Qaboos?", "Port Sultan Qaboos moved its commercial cargo to Sohar in 2014, so we quote sea freight to a cargo port and the road leg to Muttrah. State your preferred port and Incoterm on the RFQ."],
 ['Muttrah', 'Port Sultan Qaboos'], ('10', 150), ('F316L', 150, 100)),

E('quriyat', 'Quriyat', [23.32, 58.908], 'Muscat Governorate (Wilayat of Qurayyat)',
 "Flanges for Qurayyat in Muscat Governorate: Class 150 and 300 weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for coastal, fishing harbour and building work in Qurayyat, about 83 km south-east of Muscat.",
 "Qurayyat is a fishing town of Muscat Governorate with 63,133 residents in 2019, neighbouring Sur and Al Amrat. Salt is still taken by hand at Khor al-Milh, an estuary about 6 km south of the centre, and the town fort became a museum in 1987. On 28 June 2018 it set a world record for the highest daily low temperature, 42.6 °C. Flanges arrive through {P} and travel by road.",
 "Heat like that matters for plant rooms: give the design temperature of each line, because a flange's rating drops as temperature rises. Seawater lines at the harbour should be in F316L or duplex, building lines in A105.",
 ['Fishing harbour services', 'Building and villa contractors', 'Water and utilities'],
 ["Does Qurayyat's heat change which flange class I need?", "It can. ASME B16.5 ratings fall as temperature rises, so give the design temperature for each line and we check the class against the rating table before quoting."],
 ['Qurayyat, Oman'], ('6', 300), ('A105', 150, 50)),

E('ruwi', 'Ruwi', [23.60028, 58.54333], 'Muscat Governorate',
 "Flanges for Ruwi, Muscat's business district: weld neck, slip-on and blind flanges to ASME B16.5 for buildings and plant, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to engineering offices, contractors and traders in Ruwi, the main business district of Muscat.",
 "Ruwi is the main business district of Muscat, with about 85,600 residents. The Central Bank of Oman has its head office there, and Ruwi bus station is the hub for Mwasalat city and intercity routes. Bait Al Falaj, Oman's first airport, stood on this site and served flights to the Fahud and Qarn Alam oil fields; it is now offices and housing. Flanges ordered from Ruwi land at {P}.",
 "Many Ruwi buyers order for projects elsewhere in Oman. Put each site and delivery point on the RFQ, and send the line list with type, NPS, class, facing, schedule and grade so the quote can be compared line by line with others.",
 ['Engineering and procurement offices', 'Traders and stockists', 'Building contractors'],
 ["Can a Ruwi office order for oil field or interior sites?", "Yes. List each site's delivery point against its lines; the quote states sea freight to Oman and how the consignment is split, with each heat traced to its line."],
 ['Ruwi'], ('16', 300), ('A105', 300, 250)),

E('saiq', 'Saiq', [23.06667, 57.65], 'Ad Dakhiliyah Governorate (Jebel Akhdar)',
 "Flanges for Saiq on the Jebel Akhdar plateau at 2,000 m: Class 150 slip-on, weld neck and blind flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for resort, water and farm work at Saiq, on the Jebel Akhdar plateau in Ad Dakhiliyah.",
 "Saiq stands at about 2,002 m on the Saiq Plateau of Jebel Akhdar, about 150 km from Muscat and reached only by four-wheel drive. It has its own airport, the area is known for rose water and falaj irrigation, and Jebel Akhdar was named a UNESCO biosphere reserve in 2025. Temperatures run from a recorded -3.6 °C to 40.4 °C. Sea cargo lands at {P}.",
 "That range matters: give the minimum design temperature for outdoor lines so the grade suits it, and plan deliveries for vehicles that can climb the mountain road. Resort plant rooms need hot water, chilled water and fire lines, each with its own class.",
 ['Resorts and hotels', 'Rose and fruit farms', 'Water supply'],
 ["Do cold winters on Jebel Akhdar affect flange choice?", "They can. Give the lowest design temperature on the RFQ; for very cold service an impact-tested grade such as A350 LF2 replaces A105, and the quote states the grade we propose."],
 ['Saiq', 'Jebel Akhdar (Oman)'], ('2-1/2', 150), ('F304', 150, 100)),

E('samail', 'Samail', [23.3, 57.983], 'Ad Dakhiliyah Governorate (Wilayat of Samail)',
 "Flanges for Samail on the Muscat–Nizwa road: weld neck, slip-on and blind flanges to ASME B16.5 for water, farm and road work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to contractors in Samail, on the main road from Muscat through Wadi Samail to Nizwa.",
 "Samail is a wilayat of Ad Dakhiliyah with 80,538 people in 2020, about 50 km from Muscat. Wadi Samail, the Sumail Gap, runs about 60 km from Muscat Airport to Samail and carries the main road to Nizwa, and the wilayat has some 194 aflaj and a hilltop fortress. Flanges for Samail land at {P}.",
 "Water and roads are the main jobs here. Transmission mains run in larger bores where weld necks suit; farm and building lines use Class 150 slip-ons. Ask for flat faces on cast iron valves and pumps.",
 ['Water transmission', 'Road and corridor works', 'Farm irrigation'],
 ["Which flange suits a large water main through Samail?", "Weld neck flanges, bored to the pipe schedule, are the usual choice for large mains. Give NPS, class, facing and schedule, and we quote to ASME B16.5 or B16.47 above NPS 24."],
 ['Samail'], ('14', 150), ('A105', 150, 150)),

E('thumrait', 'Thumrait', [17.66694, 54.03278], 'Dhofar Governorate (Wilayat of Thumrait)',
 "Flanges for Thumrait in Dhofar: weld neck, slip-on and blind flanges to ASME B16.5 for fuel, water and base services via Salalah, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for fuel, water and building work in Thumrait, inland from Salalah in Dhofar.",
 "Thumrait is a wilayat of Dhofar with 10,552 people in the town at the 2020 census. RAFO Thumrait, an air base of the Royal Air Force of Oman, began as an oil depot, and the town's farms grow fruit, vegetables and fodder. Flanges come through {P}, then north by road.",
 "Fuel depots and base services use carbon steel A105 in Class 150 or 300 for fuel, water and fire lines. State any inspection or documentation the client sets on the RFQ; the quote confirms what we can offer.",
 ['Fuel depots and storage', 'Farm irrigation', 'Base and building services'],
 ["Which flanges suit fuel storage lines in Thumrait?", "Carbon steel A105 weld necks or slip-ons, usually Class 150 or 300 with raised faces and spiral wound gaskets. Give the design pressure and temperature and we confirm the class."],
 ['Thumrait'], ('8', 300), ('A105', 300, 100)),

E('bidiya', 'Bidiya', None, 'Ash Sharqiyah North Governorate (Wilayat of Bidiyah)',
 "Flanges for Bidiyah at the edge of the Sharqiya Sands: ASME B16.5 slip-on, weld neck and blind flanges for water and camp work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for water, farm and desert-camp work in Bidiyah, about 233 km from Muscat.",
 "Bidiyah is a wilayat of the Ash Sharqiyah region, about 233 km from Muscat, on the edge of the Sharqiya Sands, which cover about 10,000 km². Its Al-Dhahir Falaj is one of the best known in the region, and Al-Muntarib Fortress, built in the thirteenth century, reopened as a heritage site in 1991. Flanges ship to an Omani port and travel inland by road.",
 "Desert camps, wells and farms need small water and fuel lines; dust and heat favour sound gaskets and the right facing. Order spares with the first delivery, as the sands make repeat trips slow.",
 ['Desert camps and tourism', 'Wells and farm water', 'Fuel and generator lines'],
 ["What spares should a desert camp keep?", "A few blind flanges, slip-ons and gaskets in each size used on site are enough to fix a leak or cap a line. List them on the same RFQ as the main order."],
 ['Bidiya'], ('1', 150), ('A105', 150, 150), port='The Omani port that suits the site address, then by road (sea freight)'),

E('liwa', 'Liwa', [24.51, 56.57], 'Al Batinah North Governorate (Wilayat of Liwa)',
 "Flanges for Liwa, home of SOHAR Port and Freezone: weld neck, slip-on, blind and RTJ flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for plant, port and building work in Liwa, the wilayat that holds SOHAR Port and Freezone.",
 "Liwa is a wilayat of Al Batinah North with 65,291 people in 2025, about 277 km from Muscat, covering 925 km² and 51 villages near the UAE border. SOHAR Port and Freezone, a deep-sea port and free zone of over 4,500 ha with logistics, metals, petrochemical and food clusters, sits in the wilayat, and the copper smelting site at Al-Arja dates to the third millennium BC. Flanges land at {P}.",
 "Plants in the port clusters usually issue material requisitions; quote line numbers on the RFQ so each heat can be traced. Petrochemical lines may need Class 600 or ring-joint faces, and cold service needs impact-tested A350 LF2.",
 ['Petrochemical plants', 'Metals and logistics', 'Port services'],
 ["Can you ship straight to the SOHAR Port free zone?", "Yes. Name the consignee in the free zone and the Incoterm on the RFQ; we quote CFR or CIF Sohar, or FOB Mumbai for your forwarder."],
 ['Liwa, Oman', 'SOHAR Port and Freezone'], ('6', 600), ('A105', 600, 300)),

E('raysut', 'Raysut', [16.93417, 53.9925], 'Dhofar Governorate',
 "Flanges for Raysut, home of the Port of Salalah: weld neck, slip-on, blind and RTJ flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge ships forged flanges into Raysut, where the Port of Salalah stands, for port, free zone and industrial buyers in Dhofar.",
 "Raysut is a port town south-west of Salalah in Dhofar, about 20 km from the city. It holds the Port of Salalah, opened in 1998 and managed by APM Terminals, with six berths that handled 4.3 million TEU and 26.4 million tonnes of general cargo in 2025. The port is the largest private employer in Dhofar, with the Salalah Free Zone beside it. Flanges arrive straight at the port.",
 "Port and free zone plants buy for cranes' hydraulic systems, fuel, cooling water and fire mains. Name seawater grades for anything near the quay and give the line class and facing for each list.",
 ['Port and terminal services', 'Free zone industry', 'Fuel and marine supply'],
 ["Can flanges be delivered straight to Raysut?", "Yes. We quote CFR or CIF Salalah, which lands the order at Raysut; state the consignee and whether it clears into the free zone."],
 ['Raysut', 'Port of Salalah'], ('4', 300), ('duplex F51', 150, 50), port='Port of Salalah, Raysut, in the town (sea freight)'),

E('haima', 'Haima', [19.95694, 56.27583], 'Al Wusta Governorate (capital)',
 "Flanges for Haima, capital of Al Wusta: weld neck, slip-on and blind flanges to ASME B16.5 for water, field and town services, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for wells, water, fuel and building work in Haima, the capital of Al Wusta.",
 "Haima is the capital of Al Wusta Governorate, with 7,814 people in the town and 10,093 in the wilayat in 2020. The settlement began after oil explorers sank a water well and Harasiis families settled there; the wilayat lives on trade, livestock and textiles, and the Arabian Oryx Reserve lies in its Jalouni area. Sea cargo comes in through {P}.",
 "Haima sits a long way from either port, so a complete order with spares saves trips. Well and fuel lines are usually A105 Class 150 or 300; list any lines that need ring-joint faces separately.",
 ['Wells and water supply', 'Field services', 'Town building work'],
 ["How should a Haima buyer plan an order so far from the ports?", "Send the full list with spares in one RFQ and mark the delivery address; the quote covers sea freight and states how the road leg is handled."],
 ['Haima, Oman'], ('3', 300), ('A105', 300, 150)),

E('ibri', 'Ibri', [23.23639, 56.50444], 'Ad Dhahirah Governorate (Wilayat of Ibri)',
 "Flanges for Ibri in Ad Dhahirah: weld neck, slip-on and blind flanges to ASME B16.5 for solar, quarry, water and building work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for plant, quarry and building contracts in Ibri, the main town of Ad Dhahirah.",
 "Ibri is a wilayat of Ad Dhahirah with 163,473 people in 2020. It is a marble quarrying centre, and the Ibri 2 solar plant, completed in 2022 with 500 MW and 1.4 million panels, is described as Oman's largest renewable project. Roads run to Al Ain through the Mezyad border post and to Al-Ahsa in Saudi Arabia, and the Bat archaeological site lies about 24 km east. Flanges come through {P}.",
 "Quarries need water, dust suppression and compressed air lines, while the solar field needs washing water mains. Most are Class 150 A105; give the size range and quantity of blind flanges for capped ends.",
 ['Marble quarries', 'Solar and power', 'Water and building contractors'],
 ["Which flanges suit quarry water and air lines in Ibri?", "Class 150 A105 slip-ons or weld necks with raised faces cover most quarry water and compressed air lines. Give the design pressure; higher-pressure air lines may need Class 300."],
 ['Ibri'], ('5', 150), ('A105', 150, 50)),

E('manah', 'Manah', [22.791, 57.587], 'Ad Dakhiliyah Governorate (Wilayat of Manah)',
 "Flanges for Manah near Nizwa: Class 150 slip-on, weld neck and blind flanges to ASME B16.5 for water, farm and college work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for water, farm and building work in Manah, a wilayat of Ad Dakhiliyah about 160 km from Muscat.",
 "Manah borders Adam to the south, Izki to the east and Nizwa to the west, and had 7,749 people at the 2010 census. It has about 13 aflaj and the springs of Ain Al-Bilad and Ain Al-Ma'ia, Al-Fiqain Fort reopened in 1994 after restoration, and the Sultan Qaboos College for Teaching Arabic to Non-Native Speakers is based there. Cargo lands at {P}.",
 "Water and campus buildings make up most orders: pumps, tanks and mains in Class 150, with F316L where treated water is stored. Give the building or site for each line so delivery can be split.",
 ['Water supply', 'College and public buildings', 'Farm irrigation'],
 ["Can Manah orders travel with Nizwa or Izki orders?", "Yes. List each town against its lines on the RFQ and state how the order should be split; the quote confirms what we can offer."],
 ['Manah, Oman'], ('2', 150), ('F316L', 150, 150)),

E('mudhaybi', 'Mudhaybi', [22.567, 58.117], 'Ash Sharqiyah North Governorate (Wilayat of Al-Mudhaibi)',
 "Flanges for Al-Mudhaibi, the largest wilayat of Ash Sharqiyah: weld neck, slip-on and blind flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to farms, workshops and contractors in Al-Mudhaibi, including Sinaw and Samad Ash Shan.",
 "Al-Mudhaibi is the largest wilayat of Ash Sharqiyah, with 115,040 people in 2020 and two niabas, Sinaw and Samad Ash Shan. Suq Sinaw is a busy regional market, local trades include weaving, mat making, agricultural equipment and Omani sweets, and farms grow palms, lemons, alfalfa and vegetables, watered by aflaj and the Ain al-Harid spring. Flanges come in through {P}.",
 "Workshops that build farm equipment buy small mixed lots of slip-ons, blinds and threaded flanges, while sweet makers and food workshops need stainless F304 or F316L. Group the RFQ by buyer if a trader orders for several.",
 ['Agricultural equipment workshops', 'Farms and aflaj', 'Food workshops'],
 ["Do you supply small mixed lots for workshops in Sinaw?", "Yes. A mixed list of slip-ons, blinds and threaded flanges in A105 or stainless is quoted line by line, with each heat on the 3.1 certificate."],
 ['Al-Mudhaibi'], ('1-1/4', 150), ('F304', 150, 100), ),

E('rustaq', 'Rustaq', [23.39083, 57.42444], 'Al Batinah South Governorate (Wilayat of Rustaq)',
 "Flanges for Rustaq in Al Batinah South: weld neck, slip-on, blind and threaded flanges to ASME B16.5 for workshops and water, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to the industrial area, workshops and water contractors of Rustaq.",
 "Rustaq is a wilayat of Al Batinah South with about 120,000 people in 2017, roughly 160 km from Muscat. Its industrial area holds car parts and repair shops, aluminium shops, blacksmiths and lathe work, alongside mining, leather tanning and date palms, and its Falaj Al-Meisar has been on the World Heritage List since 2006. Sea cargo comes in through {P}.",
 "Lathe and fabrication shops often buy blank or blind flanges to machine, and small threaded flanges for compressors and pumps. Say whether you need finished bores or blanks, and give the grade so the 3.1 certificate matches.",
 ['Fabrication and lathe workshops', 'Mining', 'Water and farm lines'],
 ["Can Rustaq workshops order blind flanges to machine?", "Yes. Blind flanges in A105 or stainless ship with 3.1 certificates; say on the RFQ if you will bore them yourselves so the facing and thickness suit the work."],
 ['Rustaq'], ('3', 300), ('A105', 300, 50)),

E('saham', 'Saham', [24.17222, 56.88861], 'Al Batinah North Governorate',
 "Flanges for Saham between Al Khaboura and Sohar: ASME B16.5 weld neck, slip-on and blind flanges for coastal and farm work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for fishing, farm and building work in Saham, on the Batinah coast south of Sohar.",
 "Saham lies on the Batinah coast between Al Khaboura and Sohar in Al Batinah North, with a population of about 140,000 in 2017. Fishing and farming are its main industries, a livestock market runs before Eid Al Adha, and khors line the shore, among them Khor Al Milh, long a source of salt. Flanges reach Saham from {P}.",
 "Fish landing sites need seawater grades for pumps and ice plants, while farms need Class 150 carbon steel with flat faces for cast iron pumps. Saham is close enough to Sohar that its lines can share a consignment.",
 ['Fishing and ice plants', 'Farm irrigation', 'Building contractors'],
 ["Which flanges suit seawater pumps at a Saham landing site?", "Duplex F51 or F316L, depending on the pump makers' specification; name it on the RFQ. Carbon steel suits the fresh water side."],
 ['Saham'], ('4', 150), ('duplex F51', 150, 100)),

E('al-jazer', 'Al Jazer', None, 'Al Wusta Governorate (Wilayat of Al Jazer)',
 "Flanges for Al Jazer on the Arabian Sea coast of Al Wusta: ASME B16.5 weld neck, slip-on and blind flanges, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for fishing, water and road work in Al Jazer, a coastal wilayat of Al Wusta.",
 "Al Jazer is a coastal wilayat of Al Wusta with 5,658 people in 2020, bounded by Duqm to the north, Shilam in Dhofar to the south, Haima to the west and the Arabian Sea to the east. Its centre is Al-Kohal; Lakbi beach is 40 km away and pink salt lakes lie 10 km east. Flanges ship to an Omani port and come along the coast road.",
 "With a small population spread along the coast, orders here are usually for water, fishing and road projects. Name seawater grades for anything at the shore, and send spares with the first delivery.",
 ['Fishing communities', 'Water supply', 'Coastal road works'],
 ["Can Al Jazer orders ride with Duqm consignments?", "Yes. Mark each delivery point against its lines on the RFQ and the quote sets out the split."],
 ['Al Jazer'], ('2', 300), ('F316', 300, 50), port='The Omani port that suits the site address, then by the coast road (sea freight)'),

E('al-suwaiq', 'Al Suwaiq', [23.84944, 57.43861], 'Al Batinah North Governorate (Wilayat of Suwayq)',
 "Flanges for Al Suwaiq, 135 km from Muscat on the Batinah coast: weld neck, slip-on and blind flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for water, farm and building work in Al Suwaiq, one of the largest wilayats on the Batinah coast.",
 "Suwayq is a wilayat of Al Batinah North about 135 km from Muscat, roughly 48 km wide and 80 km long, with about 140,577 people in 2021 across 32 villages. It has some 31 aflaj and four natural springs, and Al Suwaiq fort was restored in 1992. Flanges come in through {P}, south down the coast road.",
 "Thirty-two villages make for many small water schemes; Class 150 A105 slip-ons and blinds are the core of most lists. Name the facing for every valve and pump joint, and give F316L where treated water is stored.",
 ['Village water schemes', 'Farm irrigation', 'Building contractors'],
 ["What class suits village water mains in Suwayq?", "Most village mains run at low pressure and use Class 150. Give the design pressure and temperature and we check the class against the ASME B16.5 rating table."],
 ['Suwayq'], ('5', 150), ('A105', 150, 250)),

E('al-buraimi', 'Al Buraimi', [24.25917, 55.78389], 'Al Buraimi Governorate (capital)',
 "Flanges for Al Buraimi on the UAE border: weld neck, slip-on and blind flanges to ASME B16.5 for trade, water and building work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to traders, contractors and water projects in Al Buraimi, the oasis city next to Al Ain.",
 "Al Buraimi is the capital of Al Buraimi Governorate, with 92,223 people at the 2020 census. The oasis city sits on the UAE border beside Al Ain, about 343 km from Muscat, and serves as a major market for goods from neighbouring governorates. It has around 49 aflaj, and Al-Khandaq Fort covers about 3,070 m². Sea cargo lands at {P}.",
 "Traders here stock for buyers across the border region; group the RFQ by type and class and give stock quantities per size. Contractors should say which country the site is in, so documents and delivery are quoted correctly.",
 ['Traders and stockists', 'Water and aflaj', 'Building contractors'],
 ["Can traders in Al Buraimi order stock lists?", "Yes. Send a list grouped by type, class and size with quantities; every flange is marked with size, class, grade and heat, and listed on its 3.1 certificate."],
 ['Al-Buraimi'], ('2', 300), ('A105', 300, 100)),

E('al-hamra', 'Al Hamra', [23.11667, 57.29306], 'Ad Dakhiliyah Governorate (Wilayat of Al Hamra)',
 "Flanges for Al Hamra below Jebel Shams: Class 150 slip-on, weld neck and blind flanges to ASME B16.5 for water and visitor sites, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for water, farm and visitor-site work in Al Hamra, on the southern slopes of the Jebel Akhdar.",
 "Al Hamra is a wilayat of Ad Dakhiliyah, a town of about 400 years at 652 m on the southern slopes of the Akhdar Mountains. Jebel Shams, Oman's highest peak, rises to the north-east, and Al Hoota Cave, described as the second largest cave in Oman, lies about 10 km from the centre. Flanges come through {P}.",
 "Visitor sites, guesthouses and farms need small water, fire and pump lines. For mountain deliveries, state on the RFQ how the order should be split by site; the quote confirms what we can offer.",
 ['Tourism and visitor sites', 'Farm irrigation', 'Water supply'],
 ["What flanges suit a guesthouse water system in Al Hamra?", "Small-bore Class 150 slip-ons or threaded flanges in A105 or F316L, with blind flanges for spare tank outlets. Give the pipe size and material for each line."],
 ['Al Hamra, Oman'], ('1-1/2', 150), ('F316L', 150, 50)),

E('ibra', 'Ibra', [22.683, 58.55], 'Ash Sharqiyah North Governorate (capital)',
 "Flanges for Ibra, capital of Ash Sharqiyah North: weld neck, slip-on and blind flanges to ASME B16.5 for water and building work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for water, building and college work in Ibra, about 170 km from Muscat.",
 "Ibra is the capital of Ash Sharqiyah North Governorate, about 170 km and two hours from Muscat on a three-lane highway, and the second largest city in its region. Ibra College of Technology is there, and local crafts include weaving and leather tanning, with dates and mangoes grown nearby. Flanges come in through {P}.",
 "Governorate offices, colleges and housing make building services the main business: Class 150 A105 for chilled water and fire lines, F316L for treated water. Give the line class for each system separately.",
 ['Public buildings and colleges', 'Water supply', 'Housing contractors'],
 ["Which flanges suit a college chilled water system in Ibra?", "Class 150 A105 weld necks for the main pipes and slip-ons for branches cover most chilled water systems. Give the design pressure, because tall risers can need Class 300."],
 ['Ibra'], ('8', 150), ('A105', 150, 50)),

E('izki', 'Izki', [22.93389, 57.775], 'Ad Dakhiliyah Governorate (Wilayat of Izki)',
 "Flanges for Izki, 138 km from Muscat: Class 150 and 300 weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to workshops, farms and contractors in Izki, in the Ad Dakhiliyah interior.",
 "Izki is a wilayat of Ad Dakhiliyah about 138 km from Muscat, covering about 2,500 km² at roughly 544 m, with 36,296 people in 2012. Its trades include construction, woodworking, blacksmithing, silverware, leather tanning and weaving, and it has an agricultural development centre and ancient aflaj. Flanges for Izki come through {P}.",
 "Builders and blacksmiths here buy mixed lots of slip-ons, blinds and threaded flanges, while farms need flat faces for cast iron pumps. Give the quantity per size, and add gasket and facing details for each line.",
 ['Construction and blacksmith workshops', 'Farm irrigation', 'Water supply'],
 ["Do you supply threaded flanges for small lines in Izki?", "Yes, threaded flanges in A105 and stainless to ASME B16.5, usually for small low-pressure lines where welding is not practical. Give the thread type and size on the RFQ."],
 ['Izki'], ('2', 300), ('F304', 300, 50)),

E('khasab', 'Khasab', [26.183, 56.25], 'Musandam Governorate (capital)',
 "Flanges for Khasab in Musandam: seawater-grade and carbon steel weld neck, slip-on and blind flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for port, marine and town work in Khasab, the capital of Musandam on the Strait of Hormuz.",
 "Khasab is the capital of Musandam Governorate, at the tip of the Musandam Peninsula on the Strait of Hormuz, with 21,651 people in 2020. The Port of Khasab handles livestock trade from Iran, the town has an airport, a government ferry and the Khasab–Tibat road, and three large dams protect it from floods. Musandam is cut off from the rest of Oman by UAE territory, so delivery is quoted to suit the route.",
 "Port and marine work calls for F316L or duplex F51 on seawater lines, and Class 150 A105 for town water. Send everything on one RFQ; a remote enclave rewards a complete order with spares.",
 ['Port and ferry services', 'Marine and fishing', 'Town water and dams'],
 ["How are flanges delivered to Khasab?", "Musandam is separated from the rest of Oman by UAE territory, so the quote names the port and route that suit your site address. State the consignee and Incoterm on the RFQ."],
 ['Khasab'], ('3', 150), ('duplex F51', 150, 50), port='The port and route that suit Musandam, confirmed with your quote (sea freight)'),

E('shinas', 'Shinas', [24.75, 56.467], 'Al Batinah North Governorate (Wilayat of Shinas)',
 "Flanges for Shinas near the UAE border: ASME B16.5 weld neck, slip-on and blind flanges for coastal, farm and building work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for building, farm and coastal work in Shinas, the northernmost coastal wilayat of Al Batinah North.",
 "Shinas is one of six coastal wilayats of Al Batinah North, next to the UAE border, with 53,949 people in 2023. In 1810 it was a stronghold on the approaches to the Strait of Hormuz; today it is a farming and fishing town on the coast road north of Liwa. Flanges arrive at {P}, a short road leg away.",
 "Being this close to the Sohar port and free zone, Shinas buyers can collect or take delivery quickly. Coastal lines need seawater grades; farm lines are Class 150 carbon steel with flat faces at cast iron pumps.",
 ['Farming and fishing', 'Building contractors', 'Water supply'],
 ["How quickly can flanges reach Shinas from Sohar?", "Shinas is a short road leg from SOHAR Port. The quote gives a firm dispatch date from Mumbai and the delivery terms you choose."],
 ['Shinas'], ('2-1/2', 150), ('A105', 150, 200)),

E('al-ashkharah', 'Al Ashkharah', [21.85, 59.567], 'Ash Sharqiyah South (Ja\'alan area)',
 "Flanges for Al Ashkharah on the Arabian Sea coast: seawater-grade and carbon steel ASME B16.5 flanges for fishing and town work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for fishing harbour and town work in Al Ashkharah, on the Ja'alan coast of Ash Sharqiyah.",
 "Al Ashkharah is a coastal town of the Ash Sharqiyah region in the Ja'alan area, 80 km from Ras al-Hadd and 90 km from Ras al-Jinz. Fishing is its main economic activity. It is far from both of Oman's main cargo ports, and the nearest is {P}, with a long road leg after.",
 "Ice plants, fish landing and harbour pumps need F316L or duplex F51; fresh water lines use A105. Order spares with the first delivery, given the distance to the ports.",
 ['Fishing and ice plants', 'Harbour services', 'Town water'],
 ["Which spares should a fish landing site in Al Ashkharah keep?", "A set of blind flanges and slip-ons in each seawater line size, in the same grade as the line, plus gaskets. List them on the same RFQ so they ship with the main order."],
 ['Al Ashkharah'], ('4', 150), ('F316L', 150, 200)),

E('muscat', 'Muscat', [23.58889, 58.40833], 'Muscat Governorate (capital)',
 "Flange supplier in Muscat: weld neck, slip-on, blind, socket weld and RTJ flanges to ASME B16.5 and B16.47, EN 10204 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for Muscat contractors, consultants and traders, from small building orders to plant line lists.",
 "Muscat is the capital of Oman, and its governorate had about 1.72 million people in 2022. Its economy rests on trade, petroleum, liquefied natural gas and ports; Port Sultan Qaboos in Muttrah, opened in 1974, moved its commercial cargo to Sohar in 2014 and now handles cruise traffic. Flanges for Muscat land at {P} and come down the coast highway.",
 "Muscat offices often buy for projects across Oman. Send one RFQ with each site, its delivery point and its line list, and the quote keeps certificates grouped by site. Building work is mostly Class 150; plant work adds Class 300 to 1500 and ring-joint faces.",
 ['EPC and consultants', 'Building contractors', 'Traders and stockists'],
 ["Do you supply flanges larger than NPS 24 for Muscat projects?", "Yes. Above NPS 24 we work to ASME B16.47 Series A or B; state which series on the RFQ, because the two do not mate."],
 ['Muscat'], ('24', 150), ('A105', 600, 300)),

E('salalah', 'Salalah', [17.01972, 54.08972], 'Dhofar Governorate (Wilayat of Salalah)',
 "Flange supplier in Salalah: weld neck, slip-on, blind and RTJ flanges to ASME B16.5 shipped to the Port of Salalah with 3.1 MTC. Get a quote.",
 "Remax Forge ships forged flanges to Salalah for free zone plants, port services and contractors across Dhofar.",
 "Salalah is the main city of Dhofar, with a metro population of about 440,000 in 2020. The Port of Salalah, about 20 km out at Raysut, is the largest private employer in Dhofar, and the Salalah Free Zone beside it is described as an emerging centre for heavy industry. Tourism peaks in the June to September khareef season. Flanges land at the port, a short road leg from the city.",
 "Free zone plants issue line lists with class, facing and grade; send them whole and the quote traces each heat to its line. Hotels and housing need Class 150 building services, and coastal lines need seawater grades.",
 ['Free zone heavy industry', 'Port and logistics', 'Hotels and building contractors'],
 ["Can you quote CIF Salalah for free zone plants?", "Yes. We quote CFR or CIF Salalah, or FOB Mumbai for your own forwarder. Name the consignee and whether the goods clear into the free zone."],
 ['Salalah', 'Port of Salalah'], ('10', 300), ('A105', 300, 300), port='Port of Salalah, Raysut, about 20 km from the city (sea freight)'),

E('sohar', 'Sohar', [24.342, 56.729889], 'Al Batinah North Governorate',
 "Flange supplier in Sohar: weld neck, slip-on, blind and RTJ flanges to ASME B16.5 for port and industrial plants, 3.1 MTC. Get a quote.",
 "Remax Forge ships forged flanges to Sohar for steel, aluminium, petrochemical and port buyers in Oman's industrial hub.",
 "Sohar is the main city of Al Batinah North and is described as Oman's industrial hub, with 140,006 people at the 2010 census. Sohar Industrial Port opened in 2002, steel is its largest investment, and Sohar Aluminium was set up in 2004. Cargo arrives at SOHAR Port and Freezone, roughly 20 km up the coast in Liwa.",
 "Smelters and steel plants run cooling water, compressed air and gas lines in Class 150 to 600; petrochemical units add ring-joint faces and impact-tested grades. Quote the line numbers from the requisition so certificates trace back.",
 ['Steel and aluminium', 'Petrochemicals', 'Port and logistics'],
 ["Which flanges suit cooling water at a Sohar smelter?", "Large-bore A105 weld necks in Class 150 or 300 are typical; above NPS 24 we work to ASME B16.47. Give NPS, class, facing and schedule for each line."],
 ['Sohar', 'SOHAR Port and Freezone'], ('20', 150), ('A105', 150, 200), port='SOHAR Port and Freezone, Liwa, roughly 20 km north-west in a straight line (sea freight)'),

E('duqm', 'Duqm', [19.66167, 57.70472], 'Al Wusta Governorate (Wilayat of Duqm)',
 "Flange supplier in Duqm: weld neck, slip-on, blind and RTJ flanges to ASME B16.5 for SEZAD plants and port work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for plant, port and town building work in Duqm and its Special Economic Zone (SEZAD).",
 "Duqm is a wilayat of Al Wusta about 550 km from Muscat, with about 12,000 people in 2017. The Special Economic Zone at Duqm (SEZAD) holds the Duqm Refinery site of 900 ha and a 600 ha fishing port with 10 m depth, completed in 2021, and Duqm Airport opened in 2014. Duqm is far from both main cargo ports; the nearest is {P}.",
 "Refinery and process work needs Class 300 to 1500, ring-joint faces, A350 LF2 for cold service and hardness limits for sour lines; state them on the RFQ. Fishing port and town work is Class 150 with seawater grades at the quay.",
 ['Refining and process', 'Fishing port services', 'Town and camp building'],
 ["Can you supply RTJ flanges for refinery lines in Duqm?", "Yes. Ring-joint weld necks to ASME B16.5 in Class 600 and above, with the ring number marked. Give the hardness limit for sour service and any impact test temperature."],
 ['Duqm'], ('6', 900), ('A105', 900, 300)),

E('sur', 'Sur', [22.56667, 59.52889], 'Ash Sharqiyah South Governorate (Wilayat of Sur)',
 "Flange supplier in Sur, Oman: weld neck, slip-on, blind and RTJ flanges to ASME B16.5 for marine and industrial work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for marine, boatyard and industrial work in Sur, about 203 km south-east of Muscat.",
 "Sur is a wilayat of Ash Sharqiyah South with 122,533 people in 2023, about 203 km south-east of Muscat. It is known for building wooden ships such as the sambuk and ghanjah, the Ras al-Jinz turtle reserve lies about 60 km away, and an airport at Ras Al Hadd was begun in 2011. Sea cargo arrives at {P}, then travels down the coast.",
 "Boatyards need small flanges for engine cooling, bilge and fuel lines, in F316L or duplex where seawater runs. Industrial buyers should send line lists with class and facing; RTJ faces suit higher-pressure gas lines.",
 ['Boatbuilding and marine', 'Industrial plants', 'Town water and building'],
 ["Which flanges suit seawater lines on a boat built in Sur?", "Small-bore F316L or duplex F51 slip-ons or weld necks, with the grade named on the RFQ. Carbon steel suits dry fuel lines."],
 ['Sur, Oman'], ('2', 150), ('duplex F51', 150, 150)),

E('tan-am', "Tan'am", [23.15, 56.467], 'Ad Dhahirah Governorate',
 "Flanges for Tan'am near Ibri: Class 150 slip-on, weld neck and blind flanges to ASME B16.5 for farm, water and hospital lines, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for farm, water and hospital work in Tan'am, a village just south-west of Ibri.",
 "Tan'am is a village in Wadi Aswad just south-west of Ibri, in the Ad Dhahirah region. It is an important centre for date production and has the 200-bed Tanam Hospital. Flanges come through {P}, then by road via Ibri.",
 "Date farms need Class 150 carbon steel for wells and mains, with flat faces at cast iron pumps. Hospital plant rooms need chilled water, hot water and fire lines; name F316L for medical or treated water where the specification asks for it.",
 ['Date farms', 'Hospital services', 'Water supply'],
 ["Can Tan'am lines travel with an Ibri order?", "Yes. Mark each delivery point against its lines on the RFQ and state how the order should be split; the quote confirms what we can offer."],
 ['Tanam, Oman'], ('3', 150), ('A105', 150, 100)),

E('as-sib', 'As Sib', [23.68028, 58.1825], 'Muscat Governorate (Wilayat of Seeb)',
 "Flanges for Seeb in Muscat Governorate: weld neck, slip-on and blind flanges to ASME B16.5 for airport, city and housing work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for building, infrastructure and housing projects in Seeb, the most populous wilayat of Muscat.",
 "Seeb is a wilayat of Muscat Governorate with 470,878 people at the 2020 census. Muscat International Airport stands on the site of the old Seeb fort, the Muscat Expressway and the N5 road serve it, and Sultan Haitham City, a planned city of about 15 million m², began construction in February 2024 with phase one due by 2030. Flanges arrive at {P} and come down the coast road.",
 "Large new districts need water, chilled water, sewage and fire mains in big bores; weld necks and B16.47 flanges cover them. Phased projects can order phase by phase with matching grades, so spares stay interchangeable.",
 ['New city and housing developers', 'Airport and infrastructure', 'Building contractors'],
 ["Can a phased Seeb project order in stages?", "Yes. Each phase is quoted on its own with the same grades, facings and markings as earlier phases, so spares and future tie-ins stay compatible."],
 ['Seeb'], ('18', 150), ('A105', 150, 150)),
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
BAN = re.compile(r'aramco|galvanis|galvaniz|paint|coating|\bMOQ\b|minimum order|price|₹|\$|transit|ex-stock|24.48 h|API 6A|NORSOK|\bPED\b|ADNOC|orifice|puddle|EN 1092|45\+|\{P\}|PDO|Petroleum Development', re.I)
assert len(B) == 39, len(B)
gen = [b['faq'][i][1] for b in B.values() for i in (1, 2)]
assert len(gen) == len(set(gen)), 'repeated generated FAQ'
for k, b in B.items():
    assert len(b['mt']) <= 60 and len(b['md']) <= 155, (k, len(b['mt']), len(b['md']))
    txt = ' '.join([b['md'], b['intro'], *b['p'], *b['ind'], *[x for f in b['faq'] for x in f]])
    assert not BAN.search(txt), (k, BAN.search(txt).group())
    assert b.get('port') or b['ll'], k
json.dump(B, open(os.path.join(H, 'om9.json'), 'w'), ensure_ascii=False, indent=1)
print(len(B))

# Extra hand-written text for pages under 250 on the first scan (digits are normalised by the scan, so these are words, not numbers).
X = {
 'bidbid': "Water authorities buying for transmission lines through the wadi usually specify valves and flanges together; send the valve schedule with the flange list so faces, classes and bolt patterns match each valve end. Butterfly valves between flanges need the right flange bore and face, so give the valve model where you can. Road and bridge contractors crossing the wadis often need short spools with a weld neck at one end and a slip-on at the other; list both ends of each spool. Housing estates growing along the Muscat road add sewage pumping stations, where ductile iron and steel meet: flat faces and full-face gaskets protect the iron side.",
 'izki': "Blacksmiths and fabricators who build gates, tanks and frames often need flanges for the water and air lines they add; a short list in two or three sizes is fine. Construction firms that build villas in the wilayat can order pump, tank and fire hydrant flanges together and list them by plot on the RFQ. For farm wells, measure the pump outlet flange before ordering, since pump makers use different drillings. The agricultural development centre and schools need ordinary building services lines in Class 150, while workshops working with silver or leather usually need only small stainless lines for water and drains.",
 'samail': "The wilayat's many aflaj run beside modern pumped schemes, so contractors often tie new steel pipe into older concrete or iron works. Give the outside diameter of what you are joining, and say whether the other side is steel, iron or concrete, so the right face and gasket can be chosen. Hospital and school buildings in the town need chilled water, hot water and fire lines; list each system separately with its class. Contractors working the length of Wadi Samail can mark each site on one order so the delivery can drop flanges along the road.",
 'jabrin': "The castle and the visitor buildings around it need fire hydrant and sprinkler lines, normally Class 150 carbon steel with blind flanges where a hydrant branch is capped for later. Farms round the town draw water from wells, and pump outlet flanges must match the pump drilling exactly; measure them, or send the pump model. For buried lines in wet ground, F316L or a heavier wall carbon steel flange lasts longer; say which on the RFQ. If you are unsure of a size, our Flange Dimension Finder turns measurements into the ASME size.",
 'ibra': "Housing projects in the governorate capital often run several blocks at once; group the RFQ by block so each line is easy to trace. The college and hospitals use stainless for laboratory and treated water lines, so name F316L where the specification asks. Leather tanning and dyeing workshops in the area need stainless flanges for acidic washes rather than carbon steel. Municipal pumping stations on the highway to Muscat need weld necks on the larger mains and flat faces where they meet cast iron valves.",
 'bahla': "Restoration and municipal work around the fort and old town often has to fit new services into tight spaces, so compact slip-on or threaded flanges in small bores are common. Pottery kilns and workshops need small gas or water lines; tell us the fuel and pressure so the class is right. Farms in the oasis irrigate from wells and aflaj, and pump flanges must match the pump outlet. List anything going to Jabrin on the same RFQ to share the road leg.",
 'al-hamra': "Mountain guesthouses rely on stored water, so tank outlets, overflow and drain connections need blind flanges and slip-ons in the tank's material. Hoota Cave and other visitor attractions have fire and ventilation services with steel pipe; give the class for each. Terraced farms below the old town use pumped irrigation from wells; measure the pump flange or send the pump model. Access to the steep lanes is tight, so state any delivery or handling needs on the RFQ; the quote confirms what we can offer.",
 'adam': "The wilayat's falaj-fed fields are being joined by pumped wells and storage tanks, so orders often mix flat-face flanges for pumps with raised-face flanges for steel mains. Fuel stations and workshops along the Salalah road need small A105 flanges for fuel and compressed air lines. Restoration work at the castle may need small stainless flanges for drainage and water services. If you are replacing a flange on an old line, send its outside diameter, bolt circle and hole count.",
 'al-ashkharah': "Fishing boats and the landing site use seawater pumps for ice making and washing; their flanges should match the pump outlet grade, usually stainless or duplex. Fuel tanks for the fleet need A105 flanges, while fresh water storage in the town needs F316L at tank outlets. Salt air is hard on carbon steel, so name the grade for every outdoor line. Many orders here are small; mixed lots are quoted line by line.",
 'rustaq': "Car repair and parts shops in the industrial area use flanges on compressors, hydraulic test rigs and exhaust fabrication; give the pressure for each so the class is right. Mining sites need water and dust suppression lines in Class 150 or 300 carbon steel, with blind flanges for future branches. Tanneries need stainless for their washes. The hospital, schools and fort restoration in the town round out the demand with building services lines.",
 'muscat': "Consultants writing specifications can name ASME B16.5 class and facing, the grade and the 3.1 certificate requirement, and we quote exactly that. Stockists who supply contractors across the capital order by type and class with quantities per size; regular lists in the same layout are quick to quote. For high-rise buildings, the static head in tall risers can push chilled water and fire lines from Class 150 into Class 300, so give the design pressure.",
 'mudhaybi': "Sinaw's market serves traders from across the Sharqiyah, and some buy flanges for resale to farms and workshops; a stock list grouped by type, class and size is quoted line by line. Spinning and weaving units need small water and air lines. Palm and lemon farms pump from wells into storage, and need flat faces on cast iron pumps. Samad Ash Shan orders can share the consignment if the delivery point is marked.",
 'ruwi': "Banks and offices in the district run large chilled water plants on the roofs and basements of their buildings. Facility managers replacing flanges should measure the existing parts or read the rim marking, and our Flange Dimension Finder will give the ASME size and class. Trading houses in Ruwi buying for resale can send stock lists grouped by type and class. Fire protection contractors need Class 150 or 300 depending on the pump pressure.",
 'raysut': "Shipping lines, bunker suppliers and terminal contractors at the port buy flanges for fuel lines, firewater mains and equipment repairs. Give the line class and facing, and name duplex or F316L for anything that sees seawater. Free zone plants should quote the consignee in the zone. Ships' agents can order spares for vessels calling at the port, marked to the vessel name for delivery.",
 'ibri': "The solar plant's cleaning water system runs long mains with many branch valves across the field, so give the size of each branch and the quantity of blind flanges for capped ends. Marble quarries cut with water and need dust suppression and slurry lines; slurry wears flanges, so name the line contents. Roads to Al Ain and Saudi Arabia bring traffic through Ibri, with fuel stations and workshops that buy small A105 flanges.",
 'quriyat': "The fishing harbour and salt workings at Khor al-Milh sit in salty, hot air, so carbon steel needs care and stainless or duplex lasts longer on outdoor lines. Ice plants and fish markets use seawater pumps; name the grade on each line. Villas and public buildings in the wilayat need Class 150 building services. Contractors working on the coast road toward Sur can mark each site on the same order.",
 'sohar': "Contractors running shutdowns at the plants should send the line list early with the shutdown window, so the quote states what can be made in time. Blind flanges for isolation are worth adding to the same order. Food and logistics companies in the free zone need Class 150 stainless for wash water and cold rooms.",
 'saiq': "Mountain farms grow roses, pomegranates and fruit on terraces fed by falaj and pumped water; pump flanges must match the pump outlet, and small stainless flanges suit rose water distilling equipment. The airport and hotels need fuel and fire lines. Plan deliveries with four-wheel-drive transport from the foot of the mountain, and state any handling needs on the RFQ; the quote confirms what we can offer.",
 'al-jazer': "Fishing camps and small harbours along the coast need seawater pumps for ice and washing, with stainless or duplex flanges. Coastal road and housing projects need water and fire lines in Class 150. Remote sites should order spares with the first delivery and keep blind flanges to cap lines while repairs are made.",
 'muttrah': "Hotels and shops round the souq and corniche need fire, chilled water and drainage lines; give the class for each and name stainless or duplex for anything near the sea. The redevelopment of the old port area will run in phases; each phase can be quoted on its own with matching grades.",
 'thumrait': "Farms around the town grow fruit, vegetables and fodder from wells, so pump flanges must match the pump outlet, flat-faced for cast iron. Road contractors on the Salalah–Thumrait road need water bowser and plant connections in small A105 flanges.",
 'nizwa': "The souq and the fort attract visitors, so hotels and shops need fire and chilled water lines. Metal workshops in the town can order small lots of blinds and slip-ons to fabricate. Contractors on the road to Al Ain can mark each site on one RFQ.",
 'salalah': "During the khareef season, building work and maintenance pick up in hotels; plan orders ahead so flanges arrive before the busy months. Farms on the plain pump well water and need flat-face flanges at cast iron pumps.",
 'masirah': "The air base and fish factory both need fuel and fire lines; state any inspection the client requires on the RFQ. Boat builders and repairers on the island need small stainless flanges for engine cooling and bilge pumps.",
 'saham': "Salt workings in the khors and fish markets need corrosion-resistant grades. The livestock market and slaughter facilities need stainless wash water lines. Farms use Class 150 carbon steel from wells to storage.",
 'shinas': "Shinas farms grow dates and vegetables on wells, needing flat faces at pumps. Traders close to the border buying for resale can send stock lists grouped by type and class.",
 'bidiya': "Desert camps on the sands use water tankers and storage tanks, which need tank outlet flanges and blinds. Fuel lines for generators use small A105 flanges.",
 'khasab': "The ferry and port services need fuel and seawater lines in suitable grades. The flood dams need large valves and their flanges; give the valve size and class.",
 'haima': "Field service companies based in the town need flanges for water, fuel and test connections. The oryx reserve and its facilities need small water lines.",
 'al-buraimi': "Workshops and builders in the oasis need small A105 lots. The falaj and well schemes use flat-face flanges at cast iron pumps.",
 'mudhaireb': "For pumps, give the pump model or outlet drilling. For tanks, list each outlet with its size. Mixed lots of slip-ons and blinds ship together.",
 'liwa': "Farms and villages in the wilayat need Class 150 water lines with flat faces at pumps; port and plant orders can share a consignment.",
 'al-suwaiq': "Fishing harbours along the coast need seawater grades; farm and village orders can travel together.",
 'manah': "Springs feed farm tanks; tank outlets need blind flanges and slip-ons in the tank's material.",
 'duqm': "Camp and housing contractors need Class 150 water and fire lines, ordered with the plant list.",
 'barka': "Villas and farms need small Class 150 lots, listed separately from plant orders.",
}
X['bidiya'] += ' Heritage work at the fortress and the 4x4 event each February bring short bursts of building and water work, so order a little ahead.'
X['haima'] += ' The town school and government offices need ordinary Class 150 building services, which can share the consignment.'
X['al-buraimi'] += ' Contractors repairing fort or market buildings should measure the old flanges before ordering replacements.'
X['saham'] += ' Ice plants at the landing sites run brine and seawater circuits that need duplex or stainless throughout.'
X['shinas'] += ' Fishing harbours on the coast need stainless or duplex for seawater pumps and ice making.'
X['al-suwaiq'] += ' The restored fort and village schools need fire and water services in Class 150 carbon steel.'
X['khasab'] += ' The airport and town water supply need fuel and water flanges in Class 150 carbon steel.'
for k, v in X.items():
    B['oman/' + k]['p'][1] += ' ' + v
    assert not BAN.search(v), (k, BAN.search(v).group())
json.dump(B, open(os.path.join(H, 'om9.json'), 'w'), ensure_ascii=False, indent=1)
