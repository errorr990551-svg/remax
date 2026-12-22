# Day 16: 11 extra thin town pages from extra_pages.csv (Saudi Arabia 7, Bahrain 4); the 4 UAE towns already pass.
# Facts: English Wikipedia (titles in "src") plus the full URLs in "src", fetched 2026-12-19. Company names left out.
# Flange data: flangeTools.js (ASME B16.5), read through node so the numbers match the site's tools.
# Bahrain: {P} in a first paragraph becomes Khalifa Bin Salman Port at Hidd and its straight-line distance (as bh10.py).
# Jabal Umm al Ru'us is a hill, so its port line is written by hand; Sabt Al Alaya has no verified coordinates.
import json, os, re, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(H, '..', '..')
sys.path.insert(0, os.path.join(H, '..'))
import apply_towns as A
FT = json.loads(subprocess.check_output(['node', '-e',
    "import('./frontend/src/assets/data/flangeTools.js').then(m=>console.log(JSON.stringify({B16:m.B16,PT:m.PT})))"], cwd=R))
FR = {0.5: '1/2', 0.625: '5/8', 0.75: '3/4', 0.875: '7/8', 1: '1', 1.125: '1-1/8', 1.25: '1-1/4', 1.375: '1-3/8', 1.5: '1-1/2', 1.625: '1-5/8', 1.75: '1-3/4', 1.875: '1-7/8', 2: '2', 2.25: '2-1/4', 2.5: '2-1/2', 2.75: '2-3/4', 3: '3', 3.25: '3-1/4', 3.5: '3-1/2'}
COL = {150: 1, 300: 2, 400: 3, 600: 4, 900: 5, 1500: 6, 2500: 7}
GRP = {'A105': '1.1', 'F316': '2.2', 'F316L': '2.3', 'F304': '2.1', 'duplex F51': '2.8'}
KBSP = (26.190, 50.714)  # Khalifa Bin Salman Port, as bh10.py
KAP = (26.489, 50.201)  # King Abdulaziz Port, Dammam, as apply_towns.PORTS
JUR = [26.31917, 50.13167]  # Jabal Umm ar Ru'us, GeoNames 101051
JUR_KM = round(A.km(*JUR, *KAP) / 5) * 5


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
    art = 'a' if grade.startswith('duplex') else 'an'
    return [f"What pressure is {art} {grade} Class {cls} flange rated for at {t} °C?",
            f"ASME B16.5 rates it {p:g} bar at {t} °C (material group {GRP[grade]}), against {p0:g} bar up to 38 °C. "
            f"Rate each joint on the hottest design temperature on its line."]


def ptxt(ll):
    d = A.km(ll[0], ll[1], *KBSP)
    if d < 6:
        return 'Khalifa Bin Salman Port at Hidd, only a few kilometres away'
    return f'Khalifa Bin Salman Port at Hidd, roughly {max(5, round(d / 5) * 5)} km {A.bearing(ll[0], ll[1], *KBSP)} in a straight line'


def E(key, city, ctry, region, md, intro, p1, p2, ind, faq, src, d, r, port, ll=None):
    mt = f'Flange Supplier in {city}, {ctry} | Remax Forge'
    if len(mt) > 60: mt = f'Flange Supplier in {city}, {ctry}'
    return key, dict(h1=mt.split(' | ')[0], mt=mt, md=md, intro=intro, region=region, p=[p1, p2], ind=ind,
                     faq=[faq, dim(*d), rate(*r)], src=src, ll=ll, pk=None, port=port)


def SA(slug, city, ll, region, md, intro, p1, p2, ind, faq, src, d, r, port=None):
    return E('saudi-arabia/' + slug, city, 'Saudi Arabia', region, md, intro, p1, p2, ind, faq, src, d, r, port, ll)


def BH(slug, city, ll, region, md, intro, p1, p2, ind, faq, src, d, r):
    return E('bahrain/' + slug, city, 'Bahrain', region, md, intro, p1.replace('{P}', ptxt(ll)), p2, ind, faq,
             src + ['Khalifa Bin Salman Port'], d, r, ptxt(ll) + ' (sea freight)', ll)


B = dict([
# ---------------- Saudi Arabia ----------------
SA('al-gwei-iyyah', "Al-Gwei'iyyah", [24.0464, 45.2656], "Riyadh Province (Al-Quway'iyah Governorate)",
 "Flanges for Al-Gwei'iyyah farms, mineral workings and highway workshops south-west of Riyadh: ASME B16.5 weld neck, slip-on and blind, 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for farm owners, mining contractors and workshops in Al-Gwei'iyyah (Al-Quway'iyah), the Riyadh Province governorate on the Riyadh–Taif road.",
 "Al-Quway'iyah, also written Al-Gwei'iyyah, is a governorate of Riyadh Province in the centre of the kingdom, 182 km south-west of the capital. It covers 52,000 km² of flat, mountainous plain on the edge of the Arabian Shield, and the 2022 census counted 71,410 people in more than 600 villages and Bedouin settlements. Dawadmi and Marat lie to the north, Al-Muzahmiyya and Dharma to the east, Al-Rain and Wadi ad-Dawasir to the south and Afif to the west. Route No. 40 between Riyadh and Taif crosses the governorate. People here work in trade, agriculture and mining, and a date festival is held every year. The western ranges of the Al-Arid mountains hold granite, gold, zinc, kyanite and feldspar, and the Khnaiguiyah deposit, spread over 353 km², is estimated at 25 million tons of minerals including zinc, copper, iron and manganese.",
 "Exploration camps, farm boreholes and roadside workshops all need tough carbon steel joints that can be fitted far from a city store. Borehole pumps and date-palm irrigation mains take Class 150 and 300 slip-on and weld neck flanges in A105; process-water and compressed-air lines at mine and quarry sites use weld neck flanges, with blinds on test points and future tie-ins; F316L suits drinking water for villages and camps. Send the pipe size, schedule and material for each line, or the outside diameter, bolt circle and hole count of a flange you are replacing, and the quote confirms the ASME B16.5 part with its EN 10204 3.1 certificate.",
 ['Al-Arid range mineral workings', 'Date palm borehole irrigation', 'Riyadh–Taif highway workshops'],
 ["Can you deliver flanges to a village in Al-Gwei'iyyah governorate?", "Yes. Sea freight can land at Jubail Commercial Port, King Abdulaziz Port in Dammam or Jeddah Islamic Port, and the quote states the port and the Incoterm, so you or your forwarder know where the goods hand over. Give the village or site name with the enquiry; the flanges ship with EN 10204 3.1 certificates, the Certificate of Origin and the commercial invoice."],
 ["Al-Quway'iyah", 'https://saudipedia.com/en/article/1214/geography/provinces-and-cities/quwaiyah-governorate'],
 ('2', 300), ('A105', 300, 100)),

SA('al-ula', "Al-'Ula", [26.6086, 37.9236], 'Medina Province (AlUla Governorate, Hejaz)',
 "Flanges for AlUla oasis farms, heritage-site facilities and resorts in Medina Province: ASME B16.5 weld neck, slip-on and blind flanges with 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for farm owners, building contractors and facility teams in Al-'Ula (AlUla), the oasis city of Medina Province on the old incense route.",
 "AlUla is an ancient oasis city and governorate in Medina Province, in the Hejaz, which grew up on the incense route and later had a stop on the Hejaz railway. Hegra, 22 km to the north, was the first site in Saudi Arabia to be inscribed as a UNESCO World Heritage Site. The governorate had 60,103 residents in 2022, and the area has seen agricultural and urban growth since the 1980s. Tayma lies about 110 km to the north-east, and Prince Abdul Majeed bin Abdulaziz International Airport serves the city. Summers are very hot, with a July mean high of 43.0 °C and a record of 47.5 °C, while January nights average 6.3 °C. Plans for the area aim to welcome 2 million tourists by 2030.",
 "Palm farms, visitor sites and new resorts bring three kinds of pipework: well pumps and irrigation mains in the oasis; chilled water, fire protection and drinking water in visitor and hotel buildings; and fuel and water supply at remote facilities. Irrigation and fire mains mostly take Class 150 slip-on and weld neck flanges in A105, drinking and treated water lines use F316L, and blinds close branches kept for later phases. Surface pipework in the summer sun can run well above the 38 °C column of the pressure tables, so give the design temperature with each line. The quote confirms the ASME B16.5 size, class and facing, with an EN 10204 3.1 certificate for each heat.",
 ['Oasis palm farm water lines', 'Heritage-site visitor facilities', 'Desert resort plant rooms'],
 ["Do AlUla's summer temperatures change the flange rating?", "They can. ASME B16.5 ratings fall as the temperature rises above 38 °C, and AlUla's July highs average 43 °C, so state the real design temperature of each line rather than the air temperature alone. Between 38 °C and 50 °C the drop is small for carbon and stainless steel flanges, but the quote still rates each one on your figure."],
 ['AlUla'], ('3', 300), ('A105', 150, 50)),

SA('ar-rass', 'Ar Rass', [25.8667, 43.5], 'Al-Qassim Province (Ar Rass Governorate)',
 "Flanges for Ar Rass water networks, farms and pump stations in Al-Qassim: ASME B16.5 slip-on, weld neck and blind flanges with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for water contractors, farm owners and municipal maintenance teams in Ar Rass, the Al-Qassim governorate south-west of Buraidah.",
 "Ar Rass lies in Al-Qassim Province, south-west of Buraidah, at an elevation of about 691 m, and Wadi al-Rummah crosses the city. It is the largest governorate in Qassim by area and the third largest by population, with 121,359 residents in 2022, 19 sub-governorates and around 200 villages. The name means an old well: settlers rebuilt the ruined town and extended it into agriculture. The climate is one of extremes, with winter temperatures from about −3 °C to 21 °C and summer temperatures from 39 °C to 50 °C.",
 "Water for some 200 villages depends on pumping stations, storage tanks, sewage lift stations and long distribution mains, alongside the wells on farms. Pump and valve connections on the mains use Class 150 weld neck and slip-on flanges in A105; treated and chlorinated water lines take F316L; lift stations need blind flanges on inspection openings and spare outlets. Lines laid in winter and run in summer see a wide temperature swing, so give the design temperature as well as the pressure. Send the size, class, facing and pipe schedule for each line, and the quote confirms the ASME B16.5 parts with EN 10204 3.1 certificates.",
 ['Qassim village water networks', 'Ar Rass sewage lift stations', 'Farm well pumping'],
 ["Which flanges suit drinking-water mains in Ar Rass?", "Village supply mains usually take Class 150 weld neck or slip-on flanges in A105 on the pumping side, and F316L stainless where the water is treated or chlorinated. Give the pipe size, schedule and working pressure, and the quote confirms each flange to ASME B16.5 with its EN 10204 3.1 certificate."],
 ['Ar Rass'], ('4', 300), ('F316L', 150, 100)),

SA('as-sulayyil', 'As Sulayyil', [20.4597, 45.5744], 'Riyadh Province (Al-Sulayyil Governorate, southern Najd)',
 "Flanges for As Sulayyil water supply, road services and building work in southern Riyadh Province: ASME B16.5 slip-on, weld neck and blind, 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for contractors, water suppliers and maintenance teams in As Sulayyil, the governorate at the southern end of Riyadh Province.",
 "Al-Sulayyil Governorate covers 58,000 km² in the south of Riyadh Province, in Najd, with its seat at Al-Sulayyil City, 532 km south of Riyadh. It had roughly 35,000 residents in 2022 and is divided into 13 administrative centres. Al-Aflaj borders it to the north, Najran Region to the south, the Eastern Province to the east and Wadi ad-Dawasir to the west. Main Road 10, which runs from the south-west of the kingdom to the Saudi–UAE border, passes through the governorate and is its main land route. The nearest airport is at Wadi ad-Dawasir, about 52 km away, and the nearest international airport is King Khalid International in Riyadh, 563 km away.",
 "Pipework here serves water supply for the administrative centres, the service stations and workshops along Road 10, and the schools, clinics and offices of the town. Water and fire lines take Class 150 and 300 slip-on and weld neck flanges in A105; small-bore fuel and compressed-air lines at service stations use threaded and socket weld flanges in A105; drinking water uses F316L. Because every delivery travels a long way by road, it pays to order spares and blind flanges in the same consignment. Send a full list with size, class, facing and grade, and the quote confirms each item to ASME B16.5 with an EN 10204 3.1 certificate.",
 ['Administrative-centre water supply', 'Road 10 service stations', 'Southern Najd building services'],
 ["Which Saudi port serves an As Sulayyil delivery?", "The nearest seaport in a straight line is the Port of Jazan, but Jeddah Islamic Port or King Abdulaziz Port in Dammam can suit better, depending on your forwarder and the road route. The quote names the port of discharge and the Incoterm, so you know where responsibility passes to you."],
 ['As Sulayyil', 'https://saudipedia.com/%D9%85%D8%AD%D8%A7%D9%81%D8%B8%D8%A9-%D8%A7%D9%84%D8%B3%D9%84%D9%8A%D9%84'],
 ('1', 300), ('A105', 300, 150)),

SA('dumat-al-jandal', 'Dumat Al-Jandal', [29.8114, 39.8683], 'Al-Jouf Province (37 km from Sakaka)',
 "Flanges for Dumat Al-Jandal oasis farms, wind farm site services and building work in Al-Jouf: ASME B16.5 weld neck, slip-on and blind, 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for farm owners, site-service contractors and builders in Dumat Al-Jandal, the historical capital of the Al-Jouf region.",
 "Dumat al-Jandal is an ancient city of ruins and the historical capital of what is now Al-Jouf Province, 37 km from Sakaka. It lies north of the Nafud desert at one end of Wadi Sirhan, was an oasis on the incense route, and its name is usually translated as Dumah of the Stone; the old city is surrounded by the historical Dumat al-Jandal Wall and stands within an oasis. The climate is dry, with about 59 mm of rain a year, a mean temperature of 22.2 °C, January lows of 3.8 °C and August highs of 38.9 °C. Near the town stands Saudi Arabia's first wind farm, 400 MW from 99 turbines, which began producing electricity in 2021.",
 "Oasis farms, the wind farm and the town each use flanged pipework in their own way. Irrigation mains and well pumps take Class 150 slip-on and weld neck flanges in A105; site services at a wind farm, such as fire water, drainage and the water supply for site buildings, use weld neck flanges with blinds on spare branches; drinking water calls for F316L. Site-service work is usually ordered by package, so a list grouped by system keeps the quote and the certificates easy to check. Send the size, class, facing and pipe schedule for each line, and the quote confirms each item to ASME B16.5 with its EN 10204 3.1 certificate.",
 ['Al-Jouf oasis farm water', 'Wind farm site services', 'Wadi Sirhan town building work'],
 ["Can you supply flanges for site services at the Dumat Al-Jandal wind farm?", "Yes, for the water, fire and drainage pipework that site buildings and services use: weld neck, slip-on and blind flanges to ASME B16.5 in carbon or stainless steel. Send the line list with size, class and grade, and the quote confirms each item with its EN 10204 3.1 certificate."],
 ['Dumat al-Jandal', 'https://www.vision2030.gov.sa/en/explore-more/dumat-aljandal/',
  'https://www.aljazeera.com/news/2021/8/8/saudi-arabias-first-wind-farm-begins-electricity-production'],
 ('6', 300), ('A105', 600, 50)),

SA('jabal-umm-al-ru-us', "Jabal Umm al Ru'us", JUR, 'Eastern Province (hill near Dhahran)',
 "Flanges for contractors and fabrication shops around Jabal Umm al Ru'us, near Dhahran: ASME B16.5 weld neck, slip-on and blind flanges, 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for oilfield contractors, fabrication shops and building firms working around Jabal Umm al Ru'us, a hill near Dhahran in Saudi Arabia's Eastern Province.",
 "Jabal Umm al Ru'us is not a town but a hill, about 114 m high according to the GeoNames gazetteer, in the Eastern Province close to Dhahran and Dammam, with the Al-Thuqbah district of Al-Khobar nearby. Dhahran, about 15 km south of Dammam, had 143,936 residents in 2022 and is the headquarters city of the national oil company: the oil concession was granted in 1933, Dammam Well No. 7 became the first commercially viable well, and commercial production began in 1938. King Fahd International Airport is about 40 km from Dhahran. Al-Thuqbah, built in the early 1950s and named after a water source, had 248,888 residents in 2022 and includes the Industrial Thuqbah area.",
 "Work around the hill comes from three directions: oilfield contractors based in Dhahran, the fabrication and machine shops of Industrial Thuqbah, and road, housing and utility projects across Dammam, Dhahran and Al-Khobar. Process and utility lines at contractor yards use weld neck flanges in Class 300 and 600, in A105 for carbon steel and F316 or F316L where the specification calls for stainless; fabrication shops order slip-on, socket weld and blind flanges by the batch for skids and spools; housing and road works take Class 150 flanges for water and drainage. Send the line list or drawing with size, class, facing, bore and grade, and the quote confirms each item to ASME B16.5 with an EN 10204 3.1 certificate.",
 ['Dhahran oilfield contractors', 'Industrial Thuqbah fabrication shops', 'Dammam-area road and housing works'],
 ["Is Jabal Umm al Ru'us a town?", f"No. It is a hill near Dhahran, listed in the GeoNames gazetteer at about 114 m. We keep this page because buyers search for the name; orders for sites around it ship by sea to King Abdulaziz Port in Dammam, about {JUR_KM} km away, and the quote states the port and the Incoterm."],
 ['https://www.geonames.org/101051', 'Dhahran', 'Al-Thuqbah', 'King Abdulaziz Port'], ('10', 600), ('F316', 600, 150),
 f"King Abdulaziz Port, Dammam, roughly {JUR_KM} km {A.bearing(*JUR, *KAP)} in a straight line (sea freight)"),

SA('sabt-al-alaya', 'Sabt Al Alaya', None, 'Aseer Province (seat of Balqarn Governorate)',
 "Flanges for Sabt Al Alaya water pumping, hospital plant rooms and building work in Balqarn, Aseer: ASME B16.5 slip-on, weld neck and blind, 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for municipal contractors, hospital maintenance teams and builders in Sabt Al Alaya, the seat of Balqarn Governorate in Aseer.",
 "Sabt Al Alaya is the seat of Balqarn Governorate, in the north-west of Aseer Province, north of Abha. The governorate is bordered by Al-Bahah Province to the north, Makkah Province to the west, Bishah to the east and Al-Namas and Al-Majardah to the south. It had 60,012 residents in 2022, the sixth largest population in Aseer, and is divided into 9 administrative centres. The town itself, listed in census tables as Al-'Ulayah, grew from 17,341 people in 2004 to 19,956 in 2010 and 20,250 in 2022. Roads 30 and 15 serve it, Abha Airport, 242 km away, is the nearest airport, and the town has its own hospital.",
 "A governorate seat needs water pumped to its villages, plant rooms for its hospital and government buildings, and services for new houses and schools. Pump stations and water mains use Class 150 and 300 slip-on and weld neck flanges in A105; hospital plant rooms take weld neck flanges on chilled-water, hot-water and fire lines, with F304 or F316L on clean and drinking water; blinds close branches kept for later extensions. Send a list with size, class, facing and grade for each line, or the dimensions of the flange you are replacing, and the quote confirms the ASME B16.5 part with an EN 10204 3.1 certificate.",
 ['Balqarn municipal water pumping', 'Hospital plant room maintenance', 'Governorate building projects'],
 ["Which port do flanges for Sabt Al Alaya arrive through?", "Sea freight can land at Jeddah Islamic Port or the Port of Jazan and continue by road to Balqarn. The quote names the port and the Incoterm, and each flange ships with its EN 10204 3.1 certificate, the Certificate of Origin and the commercial invoice."],
 ['https://saudipedia.com/en/article/1147/geography/provinces-and-cities/balqarn-governorate',
  'https://www.okaz.com.sa/article/228083', 'https://al-jazirah.com/2003/20030329/hv1.htm',
  'https://www.citypopulation.de/en/saudiarabia/asir/0611__balqarn/', 'https://sabq.org/article/0yXyk-I',
  'Jeddah Islamic Port', 'Jizan'], ('2-1/2', 300), ('F304', 150, 150),
 'Jeddah Islamic Port or the Port of Jazan, then by road (sea freight)'),

# ---------------- Bahrain ----------------
BH('a-ali', "A'ali", [26.1519, 50.5256], 'Northern Governorate (centre of Bahrain Island)',
 "Flanges for A'ali pottery workshops, villas and apartment blocks in Bahrain's Northern Governorate: ASME B16.5 slip-on, weld neck and blind, 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for plumbing contractors, building owners and workshops in A'ali, the town in the middle of Bahrain Island known for its burial mounds and pottery.",
 "A'ali is a major town of the Northern Governorate, in the middle of Bahrain Island, south of Isa Town and north of Riffa; from 2001 to 2014 it lay within the Central Governorate. Its name means high. It covers 11.2 km² and has an estimated 100,533 residents. The town is famous for its Dilmun-era burial mounds, with very large ones in its centre, and for handmade pottery sold by local potters and boutiques. In 1908 Lorimer described it as a considerable village 6 miles south-west of the Manama fort, with 200 houses of pottery-makers and date cultivators, about 8,250 date palms and the largest tumuli on the island. Cargo for A'ali lands at {P}.",
 "Houses, villas and apartment blocks, together with the workshops and shops along the town's roads, need water tanks and booster pumps, chilled-water lines, fire mains and workshop water connections. Small-bore lines take threaded and socket weld flanges in A105; pump sets and mains use Class 150 slip-on and weld neck flanges; drinking-water lines use F316L. If you are matching an old flange, measure its outside diameter, bolt circle and number of holes, note whether the face is raised, and the quote confirms the ASME B16.5 size and class with an EN 10204 3.1 certificate.",
 ["A'ali pottery workshop services", 'Northern Governorate villa plumbing', 'Isa Town–Riffa apartment blocks'],
 ["Which flange grade suits drinking-water tanks in A'ali homes?", "Stainless F316L is the usual choice for drinking water, with Class 150 slip-on or weld neck flanges on the tank and pump connections, while A105 carbon steel suits fire and chilled-water lines. Give the pipe size and material, and the quote confirms each flange to ASME B16.5 with its EN 10204 3.1 certificate."],
 ["A'ali"], ('1-1/2', 150), ('F316L', 300, 50)),

BH('diyar-al-muharraq', 'Diyar Al Muharraq', [26.31, 50.63], 'Muharraq Governorate (seven reclaimed islands)',
 "Flanges for Diyar Al Muharraq's island city: chilled-water, marina and housing services. ASME B16.5 weld neck, slip-on and blind flanges, 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for MEP contractors, facility managers and marina operators in Diyar Al Muharraq, the island city built on reclaimed land north-east of Manama.",
 "Diyar Al Muharraq is a group of seven artificial islands 10.5 km north-east of Manama, on the northern tip of Muharraq Island, after which it is named. It is a master-planned development designed as a self-contained city with commercial and residential facilities, and the islands began to be inhabited in 2015. They hold apartments, villas and townhouses, schools, healthcare and community centres, a large mall, supermarkets, parks and a beachfront marina. A causeway connects the islands to Muharraq Island, buses serve them and boats can reach the marina, while the social housing area of Deerat Al Oyoun lies to the north-west. Cargo for the islands lands at {P}.",
 "A city on reclaimed islands needs large shared services: chilled-water mains, pump rooms for towers and villas, fire networks, and marina lines that carry seawater or fuel. Chilled-water and fire mains use Class 150 and 300 weld neck flanges in A105; seawater lines and splash-zone pipework at the marina call for 316L or duplex F51, because chloride pitting and crevice attack start under gaskets; drinking water uses F316L. Send the line list by system with size, class, facing and grade, and the quote confirms each item to ASME B16.5 with an EN 10204 3.1 certificate.",
 ['Island city chilled-water mains', 'Marina fuel and seawater lines', 'Muharraq social housing services'],
 ["Which flange material suits seawater lines at the Diyar Al Muharraq marina?", "For raw seawater, duplex F51 is the usual choice, and 316L suits splash zones and brackish cooling water; A105 carbon steel is kept for fresh water, fire and chilled water. Give each line's medium, temperature and pressure, and the quote confirms the grade and class to ASME B16.5."],
 ['Diyar Al Muharraq'], ('8', 300), ('duplex F51', 150, 100)),

BH('durrat-al-bahrain', 'Durrat Al Bahrain', [25.84, 50.60], 'Southern Governorate (15 reclaimed islands)',
 "Flanges for Durrat Al Bahrain villas, marina and island services in the Southern Governorate: ASME B16.5 slip-on, weld neck and blind, 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for villa owners, facility managers and contractors on Durrat Al Bahrain, the island resort in Bahrain's Southern Governorate.",
 "Durrat Al Bahrain is the third-largest artificial island development in Bahrain, after Northern City and Diyar Al Muharraq, 40.5 km south of Manama in the Southern Governorate. Its 15 islands cover about 5 km²: six atolls, five fish-shaped islands, two crescents and two small marina islands, joined by 12 bridges. They hold villas with sea or beach views, parks, sports facilities, mosques, shops, restaurants and a marina. The project was planned in 2002 and work began in 2004; two causeways connect the islands to Bahrain Island, and about 1,000 people lived there in 2010. Cargo for the islands lands at {P}.",
 "Villas on reclaimed islands rely on pumped services: water and sewage pumping stations, irrigation for parks and gardens, pool plant rooms, and water and fuel lines at the marina. Pump and tank connections take Class 150 slip-on and weld neck flanges; 316L or duplex F51 is normally used for seawater, brackish water and splash zones, and A105 for fire water. Blind flanges close spare connections in pump rooms. Send the line list with size, class, facing and grade, and the quote confirms each item to ASME B16.5 with its EN 10204 3.1 certificate.",
 ['Island villa pumping and sewage', 'Resort marina maintenance', 'Island park irrigation'],
 ["Can one order cover several villas on Durrat Al Bahrain?", "Yes. List each villa or system as its own group on the enquiry, with size, class, facing and grade per line, and the quote keeps the groups apart. Every flange carries its heat number on an EN 10204 3.1 certificate, so replacements can be traced later."],
 ['Durrat Al Bahrain'], ('3', 150), ('F316', 150, 50)),

BH('umm-al-hassam', 'Umm Al Hassam', [26.2036, 50.6017], 'Capital Governorate (southern coast of Manama)',
 "Flanges for Umm Al Hassam apartments, villas and restaurant kitchens on Manama's south coast: ASME B16.5 slip-on, threaded and blind, 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for MEP contractors, building owners and maintenance teams in Umm Al Hassam, the Manama neighbourhood on the southern coast.",
 "Umm Al Hassam is a middle-class neighbourhood on the southern coast of Manama, Bahrain's capital and largest city, where land reclamation has pushed the shoreline out into the Gulf. Its name means Mother of Sea Shells. The area mixes grand villas with newer apartment buildings and is known for its Lebanese and Indian restaurants. Cargo for the neighbourhood lands at {P}, in the Hidd Industrial Area.",
 "Older villas and new apartment blocks need different work. Replacing pipework in an older villa often means matching a flange whose rating is not marked, so measure the outside diameter, bolt circle and number of holes before you order. New apartment buildings need booster sets and chilled-water and fire mains on Class 150 slip-on and weld neck flanges in A105, with F316L on drinking-water lines. Restaurant kitchens take small threaded and socket weld flanges on water and drain lines, and blind flanges cap connections left for later fit-outs. The quote confirms each item to ASME B16.5 with an EN 10204 3.1 certificate.",
 ['Manama apartment MEP packages', 'Restaurant kitchen water lines', 'Older villa pipework replacement'],
 ["Can you supply flanges for a restaurant fit-out in Umm Al Hassam?", "Yes. Threaded and socket weld flanges suit the small-bore kitchen water and drain lines, with slip-on flanges on larger pumps and tanks. Send the fit-out drawing or a list with size, class and material, and the quote confirms each item to ASME B16.5 with its EN 10204 3.1 certificate."],
 ['Umm Al Hassam', 'Manama'], ('1', 150), ('A105', 150, 150)),
])

# Generated FAQs must not repeat one already on the site (other pages) or within this batch.
NPS = ['1/2', '3/4', '1', '1-1/4', '1-1/2', '2', '2-1/2', '3', '3-1/2', '4', '5', '6', '8', '10', '12', '14', '16', '18', '20', '24']
TS = [50, 100, 150, 200, 250, 300]
CLS = (150, 300, 400, 600, 900, 1500, 2500)  # 400 and NPS 3-1/2 added: the older pairs are nearly used up
s = open(os.path.join(R, 'frontend/src/assets/data/exportCitiesData.js')).read()
D = json.loads(s[s.index('{'):s.rindex('}') + 1])
ud, ur, ua = set(), set(), set()  # ua: answer texts; Class 900 and 1500 share dimensions up to NPS 2-1/2
for k, e in D.items():
    if k in B: continue
    for f in e.get('faqs', []):
        ua.add(f['a'])
        m = re.search(r'NPS (\S+) Class (\d+) flange\?', f['q'])
        if m: ud.add((m.group(1), int(m.group(2))))
        m = re.search(r'an? (.+) Class (\d+) flange rated for at (\d+)', f['q'])
        if m: ur.add((m.group(1), int(m.group(2)), int(m.group(3))))
for b in B.values():
    nps, cls = re.search(r'NPS (\S+) Class (\d+)', b['faq'][1][0]).groups()
    cands = [(nps, int(cls))] + [(n, int(cls)) for n in NPS] + [(n, c) for c in CLS for n in NPS]
    pick = next(c for c in cands if c not in ud and c[0] in FT['B16'][str(c[1])] and dim(*c)[1] not in ua)
    ud.add(pick); b['faq'][1] = dim(*pick); ua.add(b['faq'][1][1])
    g, cl, t = re.search(r'an? (.+) Class (\d+) flange rated for at (\d+)', b['faq'][2][0]).groups()
    cands = [(g, int(cl), int(t))] + [(g, int(cl), x) for x in TS] + [(gg, c, x) for gg in GRP for c in CLS for x in TS]
    pick = next(c for c in cands if c not in ur and rate(*c)[1] not in ua)
    ur.add(pick); b['faq'][2] = rate(*pick); ua.add(b['faq'][2][1])
left_d = [(n, c) for c in CLS for n in NPS if n in FT['B16'][str(c)] and (n, c) not in ud]
left_r = [(g, c, x) for g in GRP for c in CLS for x in TS if (g, c, x) not in ur]
print('unused after this batch: dim', len(left_d), 'rate', len(left_r))

# Self-check: limits, banned claims and names, unique generated FAQs, industries not reused elsewhere.
# "shell" needs word bounds here: Umm Al Hassam means "Mother of Sea Shells".
BAN = re.compile(r'aramco|bapco|\bPDO\b|galvanis|galvaniz|paint|coating|\bMOQ\b|minimum order|no minimum|price|₹|\$|transit|ex-stock|24.48 h|API 6A|NORSOK|\bPED\b|ADNOC|orifice|puddle|EN 1092|45\+|\{P\}|\bKOC\b|\bKNPC\b|\bKPC\b|kuwait oil company|petroleum company|spectacle|stud bolt|pertamina|petronas|pemex|\bNNPC\b|petrovietnam|sasol|\bshell\b|exxon|s-oil|hyundai|dangote|cemex|unilever|airbus|samsung|\bLG\b'
                 r'|qatarenergy|qatargas|qapco|woqod|qatar fuel|mowasalat|jazeera|lulu|meera|midmac|llewelyn|new world centre|doha clinic|al ahli hospital|qatar radio|qatar media|oppenheimer|bear stearns|google|nabisco|citgo|conoco|oneok|northrop|bollinger|folger|chevron|valero|motiva|boeing|tüpraş|tupras|petkim|\bford\b|toyota|honda|pirelli|goodyear|\bdow\b|basf|\bkoch\b|cheniere|occidental|marathon|phillips|westinghouse|alcoa|\bppg\b|u\.?s\.? steel|honeywell|caterpillar|lockheed|general motors|mitsubishi|bridgestone|orpic|\bOQ\b|arab engineering bureau'
                 r'|flat face|hydrotest|series [ab]\b|\bNPT\b|\bMSS\b|AWWA|B16\.36|packing list|nuclear-grade'
                 r'|\balba\b|garmco|gpic|banagas|sabic|chinamex|dragon city|marassi|hardox|shaqra|masdar|vestas|\bedf\b|ma.aden|kuwait finance|eagle hills|\bjewish\b', re.I)
assert BAN.search('Shell') and not BAN.search('Sea Shells'), 'shell word bounds'
assert len(B) == 11, len(B)
gen = [b['faq'][i][1] for b in B.values() for i in (1, 2)]
assert len(gen) == len(set(gen)), 'repeated generated FAQ'
ind_used = {}
for k, e in D.items():
    if k not in B:
        for x in e.get('local', {}).get('industries', []): ind_used[x] = ind_used.get(x, 0) + 1
allind = [x for b in B.values() for x in b['ind']]
assert len(allind) == len(set(allind)), 'industry repeated in batch'
for k, b in B.items():
    assert k in D, k
    assert len(b['mt']) <= 60 and len(b['md']) <= 155, (k, len(b['mt']), len(b['md']))
    txt = ' '.join([b['md'], b['intro'], *b['p'], *b['ind'], *[x for f in b['faq'] for x in f], b['port'] or ''])
    assert not BAN.search(txt), (k, BAN.search(txt).group())
    assert all(ind_used.get(x, 0) < 3 for x in b['ind']), (k, [x for x in b['ind'] if ind_used.get(x, 0) >= 3])
json.dump(B, open(os.path.join(H, 'd16.json'), 'w'), ensure_ascii=False, indent=1)
print(len(B))
