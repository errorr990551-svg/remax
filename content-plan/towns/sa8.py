# Saudi Arabia towns, batch 8 (Day 8). Facts: Wikipedia articles fetched 2026-12-11 (titles in "src").
# Flange data: flangeTools.js (ASME B16.5), read through node so the numbers match the site's tools.
# Riyadh, Jeddah, Mecca, Dammam, Medina, Ad-Dilam and Bareq already pass the bar (250+) and are left as they are.
# Al Qadeeh has no Wikipedia article (QUESTIONS.md), so its page carries no local claims.
import json, os, re, subprocess
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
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


def E(slug, city, ll, region, md, intro, p1, p2, ind, faq, src, d, r, disp=None):
    n = disp or city
    mt = f'Flange Supplier in {n}, Saudi Arabia | Remax Forge'
    if len(mt) > 60: mt = f'Flange Supplier in {n}, Saudi Arabia'
    if len(mt) > 60: mt = f'Flange Supplier in {n}'
    return 'saudi-arabia/' + slug, dict(h1=mt.split(' | ')[0], mt=mt, md=md, intro=intro, region=region,
        p=[p1, p2], ind=ind, faq=[faq, dim(*d), rate(*r)], src=src, ll=ll, pk=None)


B = dict([
E('al-lith', 'Al Lith', [20.15, 40.26667], 'Makkah Province (Al-Lith Governorate)',
 "Flanges for Al Lith on the Red Sea coast south of Jeddah: weld neck, slip-on and blind flanges to ASME B16.5 with EN 10204 3.1 MTC. Get a quote.",
 "Remax Forge ships forged flanges from Mumbai for coastal, water and building work in Al Lith, landed at Jeddah Islamic Port and trucked down the coast road.",
 "Al Lith is the seat of Al-Lith Governorate in Makkah Province, with 20,811 residents in the city and 73,753 in the governorate at the 2022 census, the fifth largest city by population in the province. It is a Red Sea port that has long received pilgrims and goods, about 180 km south-west of Mecca and 190 km south of Jeddah on the Jeddah–Jizan coastal road. Flanges for Al Lith arrive at Jeddah Islamic Port, roughly 190 km north-west in a straight line, and come south by road.",
 "Seawater intakes, harbour services and municipal lines are the usual jobs on this coast. Name the grade for every line that sees seawater or salt spray, and give the pipe schedule for each weld neck so the bore matches the pipe.",
 ['Harbour and marine services', 'Water and municipal utilities', 'Building contractors'],
 ["Can Al Lith lines ride on a Jeddah consignment?", "Yes. Mark the delivery point against each line on the RFQ and we quote CFR/CIF Jeddah with the road leg to Al Lith, or FOB Mumbai for your own forwarder."],
 ['Al Lith'], ('6', 150), ('F316L', 150, 100)),

E('jazan-economic-city', 'Jazan Economic City', [17.29444, 42.39444], 'Jazan Province',
 "Flanges for Jazan City for Primary and Downstream Industries: weld neck, blind and RTJ flanges to ASME B16.5, shipped to Jazan port, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for plant construction and maintenance at Jazan City for Primary and Downstream Industries, shipped from Mumbai to the Port of Jazan.",
 "Jazan Economic City, now named Jazan City for Primary and Downstream Industries, is a planned industrial city in Jazan Province focused on energy and manufacturing. It was developed by MMC Corporation and Saudi Binladin Group and has been run by the Royal Commission for Jubail and Yanbu since 2015; its planned population is 300,000. The Port of Jazan in Jizan city is roughly 50 km south in a straight line, so flanges land close to site.",
 "Industrial plots here mix process piping with utilities. Send the line list with class, facing and grade, mark any sour or hydrogen service, and say which lines need ring-joint faces; the written quote lists every heat number against its line.",
 ['Process plant contractors', 'Industrial city utilities', 'Maintenance and shutdown teams'],
 ["Who issues the material certificates?", "Each flange ships with an EN 10204 3.1 certificate tied to its heat number. If your project needs 3.2 witness by a third party, state the inspection agency on the RFQ and the quote confirms it."],
 ['Jazan City for Primary and Downstream Industries'], ('8', 600), ('A105', 600, 250), disp='Jazan Economic City'),

E('hotat-bani-tamim', 'Hotat Bani Tamim', None, 'Riyadh Province (Hotat Bani Tamim Governorate)',
 "Flanges for Hotat Bani Tamim, 180 km south of Riyadh: Class 150 weld neck, slip-on, blind and flat-face flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for farm, water and campus work in Hotat Bani Tamim Governorate, shipped from Mumbai to a Gulf port and trucked through Riyadh.",
 "Hotat Bani Tamim is a governorate in Riyadh Province, about 180 km south of Riyadh, covering about 7,350 km² with 41,854 residents at the 2022 census. The Ibex Reserve Protected Area lies within it, citrus is grown there, and Prince Sattam bin Abdulaziz University runs a College of Sciences and Humanities in the town. Flanges travel by sea to the Gulf coast and then by road south through Riyadh.",
 "Farm irrigation, wells and campus services make up most orders. Class 150 A105 slip-ons and weld necks cover the steel lines; ask for flat-face flanges where they bolt to cast iron pumps or valves.",
 ['Farm irrigation and wells', 'University and campus services', 'Municipal water'],
 ["Which flange suits a cast iron pump at a farm well?", "A flat-face steel flange with a full-face gasket. A raised-face flange pulled hard against a cast iron flange can crack it, which is why ASME B16.5 points to flat faces for those joints."],
 ['Hotat Bani Tamim'], ('3', 150), ('A105', 150, 150)),

E('king-khalid-military-city', 'King Khalid Military City', [27.98194, 45.54472], 'Eastern Province (Hafar al-Batin area)',
 "Flanges for King Khalid Military City near Hafar al-Batin: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC, via Jubail. Get a quote.",
 "Remax Forge supplies forged flanges to contractors maintaining water, fuel and building services at King Khalid Military City, shipped from Mumbai to Jubail and trucked inland.",
 "King Khalid Military City is a cantonment in north-eastern Saudi Arabia, about 60 km south of Hafar al-Batin. It was built between 1976 and 1987 by the US Army Corps of Engineers, with 3,387 two-storey family homes and 21 new wells, and a pre-cast concrete plant was set up on site for the work. It houses Saudi Army brigades, and its airport was heavily used in the Gulf War. Flanges reach it from Jubail Commercial Port, roughly 420 km east in a straight line.",
 "Work on a base this size is mostly water, fuel, heating and fire services. Contractors should give the line class and grade, and state any inspection or document needs the client sets on the RFQ; the quote confirms what we can offer.",
 ['Base maintenance contractors', 'Water and well services', 'Fire protection'],
 ["Can you supply blind flanges for well heads and tests?", "Yes. Blind flanges in the same class and grade ship with the order, marked with standard, size, class, grade and heat number, and listed on the same 3.1 certificate."],
 ['King Khalid Military City'], ('10', 150), ('A105', 300, 200)),

E('knowledge-economic-city-medina', 'Knowledge Economic City Medina', None, 'Madinah Province',
 "Flanges for Knowledge Economic City in Medina: Class 150 and 300 weld neck, slip-on and blind flanges to ASME B16.5, via Yanbu, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for building, district cooling and utility work at Knowledge Economic City, landed at Yanbu Commercial Port and trucked to Medina.",
 "Knowledge Economic City is a development of about 4.8 km² in Medina, launched by King Abdullah bin Abdulaziz in June 2006 as the third of six economic cities. The project was valued at 30 billion riyals and planned to create 20,000 jobs and homes for 150,000 people. Flanges for the site land at Yanbu Commercial Port on the Red Sea and travel inland to Medina by road.",
 "Mixed-use districts like this need building services, chilled water and fire lines. Class 150 and 300 flanges in A105 or F316L cover most of them; give the pipe schedule for each weld neck and list blind flanges for future branches.",
 ['Building services contractors', 'District cooling and chilled water', 'Fire protection'],
 ["Can site lines in Medina be split by building?", "Yes. Mark the building or zone against each line on the RFQ and state any case marking you need; the quote confirms what we can offer."],
 ['Knowledge Economic City, Medina'], ('12', 150), ('F316L', 300, 50), disp='Knowledge Economic City, Medina'),

E('king-abdullah-economic-city', 'King Abdullah Economic City', [22.4, 39.083], 'Makkah Province (Rabigh Governorate)',
 "Flanges for King Abdullah Economic City north of Jeddah: weld neck, slip-on and blind flanges to ASME B16.5 with EN 10204 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for building, utility and industrial projects at King Abdullah Economic City, shipped from Mumbai to Jeddah Islamic Port.",
 "King Abdullah Economic City lies on the Red Sea coast in Rabigh Governorate, about 40 km south of Rabigh and 100 km north of Jeddah. It covers 173 km², was built by Emaar Properties, and has a station on the Haramain High Speed Railway, opened in 2018; KAUST at Thuwal is about 20 km south. Jeddah Islamic Port is roughly 100 km south in a straight line.",
 "Coastal utilities, district cooling and light industry are the usual buyers. Name the grade for lines near seawater, give the schedule for each weld neck, and list blind flanges for tie-ins left for later phases.",
 ['District cooling and utilities', 'Light industry and logistics', 'Building contractors'],
 ["Can you deliver to the city rather than the port?", "Yes. We quote CFR/CIF Jeddah with road delivery when you give the site address, or FOB Mumbai if your forwarder collects."],
 ['King Abdullah Economic City'], ('14', 150), ('F316', 150, 150)),

E('irqah', 'Irqah', [24.687, 46.582], 'Riyadh Province (Riyadh city)',
 "Flanges for Irqah in north-west Riyadh: Class 150 and 300 weld neck, slip-on, blind and threaded flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for building services and maintenance in Irqah, delivered with Riyadh consignments from a Gulf port.",
 "Irqah, also written Ergah, sits on the north-western fringe of Riyadh and is now treated as a neighbourhood of the city, run by the Irqah Sub-Municipality. Flanges for Irqah travel with Riyadh orders: by sea to Jubail Commercial Port, roughly 400 km north-east in a straight line, then by road.",
 "Villa compounds, offices and their pump rooms, chilled water and fire lines are typical. Threaded flanges suit small low-pressure lines; above that, use slip-on or weld neck flanges with the pipe schedule stated.",
 ['Building services', 'Fire protection', 'Maintenance contractors'],
 ["When should a threaded flange be avoided?", "On lines with heavy vibration, temperature cycling or high pressure. From Class 600 the pipe needs Schedule 80 or heavier to keep enough wall under the thread; use weld neck or socket weld flanges instead."],
 ['Irqah'], ('2', 300), ('A105', 150, 50)),

E('layla', 'Layla', [22.30111, 46.716778], 'Riyadh Province (Al-Aflaj Governorate)',
 "Flanges for Layla, seat of Al-Aflaj Governorate: weld neck, slip-on, blind and flat-face flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for farm, water and municipal work in Layla and Al-Aflaj, shipped from Mumbai to the Gulf and trucked south.",
 "Layla is the administrative seat of Al-Aflaj Governorate in Riyadh Province, with 29,698 residents in 2022, run by Al-Aflaj Municipality. The town is named after Layla al-Amiriyah, the heroine of the Layla and Majnun romance. Flanges for Layla come by sea to King Abdulaziz Port in Dammam, roughly 580 km north-east in a straight line, and then by road.",
 "Irrigation, wells and municipal pumping lead orders in Al-Aflaj. Give the bore and class of each pump flange, ask for flat faces where they meet cast iron, and include blind flanges to cap spare branches.",
 ['Farm irrigation', 'Municipal water', 'Workshops and maintenance'],
 ["Can you match an old flange from a farm pump?", "Yes. Measure its outside diameter, bolt circle and number of holes; our Flange Dimension Finder turns those into the ASME size and class, and the RFQ can quote it."],
 ['Layla (town)'], ('5', 150), ('A105', 150, 200)),

E('tabuk', 'Tabuk', [28.39722, 36.57889], 'Tabuk Province',
 "Flanges for Tabuk, capital of Tabuk Province: weld neck, slip-on, blind and RTJ flanges to ASME B16.5 with EN 10204 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for utility, building and plant maintenance work in Tabuk, shipped from Mumbai to Yanbu and trucked north.",
 "Tabuk is the capital of Tabuk Province, with 594,350 residents at the 2022 census. It is home to the University of Tabuk, founded in 2006 with branches in Umluj, Haql, Tayma and Duba, the private Fahd bin Sultan University and technical colleges, and Prince Sultan International Airport serves it. The 16th-century Tabuk Castle on the old Hajj route is open to visitors. Flanges for Tabuk land at Yanbu Commercial Port, roughly 500 km south in a straight line.",
 "Water, power, campus and hospital services are the main buyers, plus contractors working on the north-west coast. List each line with class, facing and grade; one consignment can carry lines for Tabuk and for coastal sites, each marked with its delivery point.",
 ['Utilities and water', 'University and hospital services', 'Regional contractors'],
 ["Can Tabuk and Duba lines travel together?", "Yes. One RFQ can cover several sites; mark the site against each line and state any case marking you need, and the quote confirms what we can offer."],
 ['Tabuk, Saudi Arabia'], ('16', 150), ('A105', 600, 150)),

E('tayma', 'Tayma', [27.62972, 38.54389], 'Tabuk Province (Tayma Governorate)',
 "Flanges for Tayma oasis in Tabuk Province: Class 150 weld neck, slip-on, blind and flat-face flanges to ASME B16.5, via Yanbu, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for farm, water and municipal work in Tayma Governorate, landed at Yanbu and trucked north.",
 "Tayma is an oasis town and governorate seat in Tabuk Province, with 42,164 residents in 2022, about 264 km south-east of Tabuk and about 400 km north of Medina. It is known for dates and its archaeology: the German Archaeological Institute works there, the Tayma Museum of Archaeology and Ethnography is in the town, and the Al-Naslaa rock lies nearby. Yanbu Commercial Port is roughly 400 km south in a straight line.",
 "Date farms, wells and town water are the usual jobs. Class 150 A105 or F316L flanges cover most lines; give the bore of each pump flange and order flat faces where they meet cast iron.",
 ['Date farms and irrigation', 'Municipal water', 'Workshops'],
 ["Is stainless worth it for well water in Tayma?", "Where the water is aggressive or the line runs hot in the sun, F316L is the usual choice; A105 is fine for most dry, low-temperature service. Your water analysis decides it."],
 ['Tayma'], ('2-1/2', 150), ('F316L', 150, 50)),

E('tanomah', 'Tanomah', [18.94722, 42.17639], 'Asir Province (Tanomah Governorate)',
 "Flanges for Tanomah in the Sarawat Mountains of Asir: Class 150 weld neck, slip-on and blind flanges to ASME B16.5, via Jazan, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for water, building and municipal work in Tanomah, shipped from Mumbai to the Port of Jazan and trucked into the mountains.",
 "Tanomah is a governorate in Asir Province, about 120 km north of Abha in the Sarawat Mountains, with 17,756 residents in 2022. Flanges for Tanomah land at the Port of Jazan, roughly 230 km south in a straight line, and climb by road through Asir.",
 "Mountain water schemes pump uphill, so pressure at the lower stations can be higher than in a flat town. Size the class on the highest working pressure on each line, and list blind flanges for test points and future branches.",
 ['Municipal water and pumping', 'Building contractors', 'Tourism and hospitality projects'],
 ["Why can a mountain pumping line need Class 300?", "A pump lifting water a few hundred metres adds about 1 bar for every 10 m of head, so the lowest flanges see the most pressure. Where that exceeds what Class 150 holds at the working temperature, step up to Class 300."],
 ['Tanomah'], ('4', 300), ('A105', 300, 100)),

E('udhailiyah', 'Udhailiyah', None, 'Eastern Province (Al-Ahsa area)',
 "Flanges for Udhailiyah in the Eastern Province: weld neck, slip-on, blind and RTJ flanges to ASME B16.5, via Dammam, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to contractors serving oil and gas facilities around Udhailiyah, shipped from Mumbai to King Abdulaziz Port in Dammam.",
 "Udhailiyah is a small residential compound of the national oil company in the Eastern Province, home to about 1,350 people and the smallest of its four family compounds. Its airstrip is closed to commercial traffic; Al-Ahsa International Airport in Hofuf is 45 km away. Flanges for work around Udhailiyah land at King Abdulaziz Port in Dammam and travel south by road.",
 "Oil and gas maintenance contractors here need flanges that match the line class exactly. Give ring numbers for RTJ joints, mark sour service, and state the certificate type the client requires.",
 ['Oil and gas maintenance contractors', 'Compound services', 'Utilities'],
 ["What does sour service mean for the flanges we order?", "Under NACE MR0175/ISO 15156, carbon steel flanges must be normalised or normalised and tempered, with hardness at 22 HRC or below, and that is reported on the certificate. Mark each sour line on the RFQ."],
 ['Udhailiyah'], ('6', 900), ('A105', 900, 100)),

E('jizan', 'Jizan', [16.88917, 42.56111], 'Jazan Province',
 "Flanges for Jizan, capital of Jazan Province: weld neck, blind and RTJ flanges to ASME B16.5, shipped straight to the Port of Jazan, 3.1 MTC. Get a quote.",
 "Remax Forge ships forged flanges for refinery, utility and building work in Jizan, landed at the Port of Jazan in the city.",
 "Jizan is the capital of Jazan Province on the Red Sea coast, with 173,919 residents in the city at the 2022 census. It has its own seaport, the Port of Jazan, and Jizan Regional Airport, and the Jazan refinery, rated at 400,000 barrels a day, produces LPG, sulphur, asphalt, benzene and paraxylene. Because the port is in the city, flanges land a short road trip from site.",
 "Refinery maintenance and coastal utilities lead demand. Give ring numbers for RTJ joints, name the grade for hydrocarbon, hydrogen and seawater lines, and mark sour service where it applies.",
 ['Refinery maintenance contractors', 'Port and marine services', 'Water and power utilities'],
 ["Can flanges be delivered CIF Jazan?", "Yes. We quote FOB Mumbai or CFR/CIF Port of Jazan, and road delivery to the site when you give the address."],
 ['Jizan'], ('3', 1500), ('A105', 1500, 300)),

E('al-qadeeh', 'Al Qadeeh', None, 'Eastern Province',
 "Flanges for Al Qadeeh in the Eastern Province: weld neck, slip-on, blind and RTJ flanges to ASME B16.5, with EN 10204 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to contractors and maintenance teams in Al Qadeeh, shipped from Mumbai to the Saudi port that suits the site.",
 "We ship flanges to Al Qadeeh by sea to the Saudi port that suits the site address, and confirm the port and road leg with the quote. Send the site address with the RFQ; every line is quoted with its standard, size, class, facing and grade, and the certificates carry the heat number marked on each flange.",
 "Most local orders are maintenance spares and small project packages. Group the lines by class, list blind flanges for capping and tests, and name the gasket face so the flanges match what is already in the plant.",
 ['Maintenance contractors', 'Utilities', 'Building services'],
 ["What do I send to get a quote?", "For each line: flange type, NPS, class, facing, bore or schedule, grade and quantity, plus the delivery address. The itemised written quote follows within 30 minutes of a complete RFQ."],
 [], ('1-1/2', 300), ('A105', 300, 300)),

E('al-qunfudhah', 'Al Qunfudhah', [19.12639, 41.07889], 'Makkah Province (Al Qunfudhah Governorate)',
 "Flanges for Al Qunfudhah on the Red Sea coast of Tihamah: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for coastal water, building and campus work in Al Qunfudhah, shipped from Mumbai to a Red Sea port and trucked along the coast.",
 "Al Qunfudhah is a Red Sea city in Tihamah, Makkah Province, with 42,447 residents in the town and 205,188 in the governorate in 2022; the governorate covers about 5,195 km². It hosts branches of Umm Al-Qura University and Imam Muhammad ibn Saud Islamic University and a technical industrial institute, and a regional airport was started in 2018. The nearest port we ship to is the Port of Jazan, roughly 290 km south-east in a straight line; Jeddah is also an option.",
 "Seawater, campus and municipal lines are the usual mix. Name the grade on every seawater line, give the schedule for each weld neck, and list the blind flanges for tests and tie-ins.",
 ['Water and desalination', 'University and campus services', 'Building contractors'],
 ["Jazan or Jeddah: which port for Al Qunfudhah?", "Both work. Send the site address and we quote the port and road leg that suit it, or FOB Mumbai if your own forwarder collects."],
 ['Al Qunfudhah'], ('8', 150), ('duplex F51', 150, 100)),

E('khamis-mushait', 'Khamis Mushait', [18.3, 42.733], 'Asir Province',
 "Flanges for Khamis Mushait in Asir: weld neck, slip-on, blind and threaded flanges to ASME B16.5, via Jazan, EN 10204 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to trading houses, contractors and maintenance teams in Khamis Mushait, shipped from Mumbai to the Port of Jazan.",
 "Khamis Mushait is a city in Asir Province with 535,065 residents at the 2022 census, described as the fourth-largest trading centre in Saudi Arabia. It sits 2,066 m above sea level, 884 km from Riyadh, and King Khalid Air Base, with a 12,400 ft runway, is beside the city. Flanges land at the Port of Jazan, roughly 160 km south in a straight line, and climb into Asir by road.",
 "Traders and contractors here buy a wide range: Class 150 and 300 slip-ons and weld necks, blind flanges and threaded flanges for small lines. A stock-style list with sizes, classes and quantities can be quoted line by line.",
 ['Trading houses and stockists', 'Building and water contractors', 'Maintenance teams'],
 ["Can a trader order a mixed list of sizes?", "Yes. Send the full list with type, NPS, class, facing, grade and quantity per line; each line is listed on the written quote and every flange carries its heat number."],
 ['Khamis Mushait'], ('1', 150), ('F304', 150, 150)),

E('yanbu', 'Yanbu', [24.08944, 38.06194], 'Madinah Province (Yanbu Governorate)',
 "Flanges for Yanbu refineries and petrochemical plants: weld neck, blind and RTJ flanges to ASME B16.5, shipped CIF Yanbu with 3.1 MTC. Get a quote.",
 "Remax Forge ships forged flanges for refinery, petrochemical and utility work in Yanbu, landed at Yanbu Commercial Port in the city.",
 "Yanbu, in Madinah Province, had 331,916 residents in 2022. It has three oil refineries, a plastics facility and several petrochemical plants, and three crude pipelines from the eastern fields end there. Its two seaports are Yanbu Commercial Port and King Fahd Industrial Port, and Yanbu Al-Sina'iya, the industrial city set up in 1975, hosts Yanbu Industrial College. Medina is 160 km east. Flanges land at the port in the city, a short road trip from the plants.",
 "Shutdown packages, line repairs and new units drive most orders. Give the ring number on RTJ lines, name the grade on hydrogen, sour and seawater service, and list the heat-treatment or hardness limits the plant specification sets.",
 ['Refinery and petrochemical maintenance', 'Shutdown contractors', 'Port and marine services'],
 ["Can you supply Class 900 and 1500 ring-joint flanges?", "Yes, to ASME B16.5 up to NPS 24, with the ring groove cut to the ring number on your line list and the 3.1 certificate listing each heat number."],
 ['Yanbu'], ('4', 900), ('A105', 900, 350)),

E('ha-il', "Ha'il", [27.51667, 41.68333], "Ha'il Province",
 "Flanges for Ha'il, capital of Ha'il Province: weld neck, slip-on, blind and flat-face flanges to ASME B16.5 with EN 10204 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for farm, water, campus and building work in Ha'il, shipped from Mumbai to a Saudi port and trucked inland.",
 "Ha'il is the capital of Ha'il Province, with 448,623 residents in the city at the 2022 census. The University of Hail was founded in 2006, Hail International Airport serves the province, and Hail railway station on the Riyadh–Qurayyat line opened in 2017. A large share of the kingdom's wheat comes from the province. The nearest port on our list is Yanbu Commercial Port, roughly 530 km south-west in a straight line; Gulf ports and rail via Riyadh are also options.",
 "Centre-pivot irrigation, grain storage and town water lead orders. Ask for flat faces on cast iron pumps and valves, and give the bore and class of every pump flange.",
 ['Farm irrigation and grain storage', 'Municipal water', 'University and building services'],
 ["Which port is best for Ha'il?", "It depends on the site. We quote Yanbu or a Gulf port with the road leg once you send the address, or FOB Mumbai for your own forwarder."],
 ['Hail (city)'], ('6', 300), ('A105', 150, 250), disp="Ha'il"),

E('hofuf-al-mubarraz', 'Hofuf-Al-Mubarraz', [25.383, 49.583], 'Eastern Province (Al-Ahsa Governorate)',
 "Flanges for Hofuf and Al-Mubarraz in Al-Ahsa: weld neck, slip-on, blind and RTJ flanges to ASME B16.5, via Dammam, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to oil and gas, farm and building contractors in Hofuf and Al-Mubarraz, shipped from Mumbai to King Abdulaziz Port in Dammam.",
 "Hofuf, seat of Al-Ahsa Governorate, is the second-largest city in the Eastern Province with 729,606 residents in 2022, and Al-Mubarraz is its northern neighbour. Hofuf is the closest city to the Ghawar oil field, has a station on the Dammam–Riyadh railway, and hosts King Faisal University's agriculture and veterinary faculties. King Abdulaziz Port in Dammam is roughly 140 km north-east in a straight line.",
 "Orders here split between oil and gas maintenance and the oasis's farms and town services. Mark sour lines and ring numbers for the first, and flat faces for cast iron pumps for the second; both can go on one RFQ.",
 ['Oil and gas maintenance contractors', 'Oasis irrigation and farms', 'Building and municipal services'],
 ["Can oil and gas lines and farm lines go on one quote?", "Yes. List them on one RFQ with the site against each line; certificates and markings follow each line's specification."],
 ['Hofuf', 'Al-Mubarraz'], ('2', 600), ('A105', 600, 300), disp='Hofuf and Al-Mubarraz'),

E('hafr-al-batin', 'Hafr Al-Batin', [28.43417, 45.96361], 'Eastern Province (Hafar al-Batin Governorate)',
 "Flanges for Hafar al-Batin: weld neck, slip-on and blind flanges to ASME B16.5 for water, power and industrial park work, via Jubail, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for water, power and industrial work in Hafar al-Batin, shipped from Mumbai to Jubail Commercial Port and trucked north.",
 "Hafar al-Batin had 387,096 residents in the city and 467,007 in the governorate in 2022. It lies 430 km north of Riyadh and 94 km from the Kuwait border, and has a distillation plant, an electric substation, an army base and an industrial park for heavy manufacturing. Qaisumah airport is about 20 km south-east. Jubail Commercial Port is roughly 400 km south-east in a straight line.",
 "Water treatment, power and the plants in the industrial park are the main buyers. List each line with class, facing and grade, and add blind flanges for hydrotest ends.",
 ['Water treatment and distillation', 'Power and substations', 'Industrial park manufacturers'],
 ["Can Hafar al-Batin and Qaisumah orders ship together?", "Yes. Mark the site against each line on the RFQ and state any case marking you need; the quote confirms what we can offer."],
 ['Hafar al-Batin'], ('10', 300), ('F316', 300, 100), disp='Hafar al-Batin'),

E('wadi-al-dawasir', 'Wadi Al-Dawasir', None, 'Riyadh Province (Wadi ad-Dawasir Governorate)',
 "Flanges for Wadi ad-Dawasir farms, granary and town water: weld neck, slip-on, blind and flat-face flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for farm, grain storage and municipal work in Wadi ad-Dawasir, shipped from Mumbai to a Saudi port and trucked south.",
 "Wadi ad-Dawasir is a governorate in Riyadh Province, 650 km south of Riyadh, covering 45,740 km² with 91,535 residents at the 2022 census. Its cultivated land reached 3,107 km² in 2016, growing wheat, potatoes, tomatoes and melons, and it has a granary of 500,000 tonnes, the second largest in the province. The Al-Faw archaeological area joined the UNESCO list in 2024. We confirm the port and road leg with the quote.",
 "Large farms run long irrigation mains and many pumps. Give the bore and class for each pump flange, use flat faces on cast iron, and order spare blind flanges for capping and pressure tests.",
 ['Large-scale farms and irrigation', 'Grain storage', 'Municipal water'],
 ["What gasket goes with a flat-face flange?", "A full-face gasket that covers the whole face out to the bolt holes, so the bolt load spreads evenly and the cast iron flange is not bent."],
 ['Wadi ad-Dawasir'], ('20', 150), ('A105', 150, 300), disp='Wadi ad-Dawasir'),

E('al-majma-ah', "Al Majma'ah", [25.90986, 45.38061], 'Riyadh Province (Majmaah Governorate)',
 "Flanges for Majmaah, north of Riyadh: weld neck, slip-on, blind and threaded flanges to ASME B16.5 for campus and water work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for university, hospital, water and building work in Majmaah, shipped from Mumbai to Jubail and trucked inland.",
 "Majmaah is a governorate in Riyadh Province with 151,877 residents at the 2022 census. Majmaah University, a public university founded in 2009, teaches medicine and engineering among other subjects, and the town has a station on the Riyadh–Qurayyat railway and the Majmaah Sports City Stadium. Jubail Commercial Port is roughly 440 km east in a straight line.",
 "Campus, hospital and stadium services mean chilled water, fire and plumbing lines. Class 150 slip-ons and weld necks in A105 or F316L cover most of it; list blind flanges for future connections.",
 ['University and hospital services', 'Fire protection', 'Municipal water'],
 ["Slip-on or weld neck for a chilled water main?", "Slip-ons are cheaper to fit and fine for most Class 150 building lines. Weld necks suit larger sizes, higher pressure or lines that cycle in temperature, because the tapered hub carries the stress better."],
 ['Majmaah'], ('8', 300), ('F316L', 150, 150), disp='Majmaah'),

E('az-zaimah', 'Az Zaimah', [21.61861, 40.11333], 'Makkah Province',
 "Flanges for Az Zaimah between Mecca and Taif: Class 150 weld neck, slip-on, blind and flat-face flanges to ASME B16.5, via Jeddah, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for water, farm and building work in Az Zaimah, landed at Jeddah Islamic Port and trucked inland.",
 "Az Zaimah, also spelled Az Zaymah, is a village in Makkah Province about 20 km north-west of Taif, between Mecca and Taif, and lies on the old northern pilgrimage road from the Gulf to Mecca. Jeddah Islamic Port is roughly 100 km west in a straight line, so flanges for Az Zaimah come off the ship at Jeddah and up the road towards Taif.",
 "Village water, farm pumps and small building jobs are the usual orders. Class 150 A105 covers most lines; ask for flat faces where they bolt to cast iron and give the bore for each pump flange.",
 ['Farm water and irrigation', 'Municipal water', 'Small building contractors'],
 ["Can Az Zaimah lines ship with a Taif order?", "Yes. One RFQ can cover both; mark the delivery point against each line."],
 ['Az Zaimah'], ('1-1/4', 150), ('A105', 300, 50)),

E('riyadh-al-khabra', 'Riyadh Al-Khabra', None, 'Al-Qassim Province (Riyadh Al Khabra Governorate)',
 "Flanges for Riyadh Al Khabra in Al-Qassim: Class 150 weld neck, slip-on, blind and flat-face flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for farm, water and workshop buyers in Riyadh Al Khabra, shipped from Mumbai to a Gulf port and trucked to Al-Qassim.",
 "Riyadh Al Khabra is a governorate in Al-Qassim Province with 31,203 residents at the 2022 census, 25,588 of them urban, on 1,707 km². Its historic town is known for trading and the exchange of goods, and the El-Abry Museum for Heritage and Classic Cars is there. Flanges come by sea to the Gulf coast and then by road to Al-Qassim; we confirm the port with the quote.",
 "Farms, workshops and town water lead orders. A mixed list of Class 150 slip-ons, blinds and flat-face flanges in A105 can be quoted line by line.",
 ['Farms and irrigation', 'Workshops and traders', 'Municipal water'],
 ["Can an Al-Qassim order combine several towns?", "Yes. List every line with its town; state any case marking you need on the RFQ, and the quote confirms what we can offer."],
 ['Riyadh Al Khabra'], ('2', 150), ('A105', 150, 100), disp='Riyadh Al Khabra'),

E('um-al-sahek', 'Um Al-Sahek', [26.54167, 49.98667], 'Eastern Province (Qatif Governorate)',
 "Flanges for Umm al-Sahik in Qatif Governorate: weld neck, slip-on, blind and RTJ flanges to ASME B16.5, near Dammam port, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for oil and gas maintenance, utility and building work in Umm al-Sahik, landed at King Abdulaziz Port in Dammam.",
 "Umm al-Sahik is a town in Qatif Governorate in the Eastern Province, under the administration of Safwa City, with 15,378 residents in 2022. It lies close to King Abdulaziz Port in Dammam, so the road leg after the ship is short.",
 "Contractors here serve the Gulf coast's oil and gas plants as well as local building work. Give ring numbers for RTJ lines, mark sour service, and state the certificate type the client requires.",
 ['Oil and gas maintenance contractors', 'Utilities', 'Building services'],
 ["Can Umm al-Sahik, Safwa and Qatif lines ship together?", "Yes. Mark the site against each line on the RFQ; one consignment can carry all three."],
 ['Umm al-Sahik'], ('12', 300), ('A105', 600, 50), disp='Umm al-Sahik'),
E('jubail', 'Jubail', [27.0, 49.65444], 'Eastern Province (Jubail Governorate)',
 "Flanges for Jubail Industrial City: weld neck, blind and RTJ flanges to ASME B16.5 for refinery, petrochemical and desalination plants. Get a quote.",
 "Remax Forge ships forged flanges for refinery, petrochemical, steel and desalination work in Jubail, landed at Jubail Commercial Port in the city.",
 "Jubail had 474,679 residents in 2022. Jubail Industrial City, set up in 1975, covers 1,016 km² and is described as the world's largest industrial city, producing about 7% of Saudi GDP. It holds refineries, petrochemical plants, steel mills, aluminium works and desalination plants; one desalination plant produces 5.6 million m³ a day, and an independent water and power plant gives 2,743.6 MW and 800,000 m³ of water a day. Jubail has two seaports, Jubail Commercial Port and King Fahd Industrial Port, so flanges land beside the plants.",
 "Shutdowns, tie-ins and new units in the industrial city need exact matches to the line class. Give ring numbers for RTJ joints, the grade for hydrogen, sour and seawater lines, and any hardness or impact-test limits the plant specification sets.",
 ['Refinery and petrochemical maintenance', 'Desalination and power plants', 'Steel and aluminium works'],
 ["Which grades suit seawater lines at a Jubail desalination plant?", "Duplex F51 is a common choice, with super duplex F53 or F55 where chlorides or temperature are higher; 6Mo F44 is another option. The plant's line specification names the grade."],
 ['Jubail'], ('16', 300), ('duplex F51', 300, 200)),

E('khobar', 'Khobar', [26.283, 50.2], 'Eastern Province (Khobar Governorate)',
 "Flanges for Al Khobar contractors and engineering firms: weld neck, slip-on, blind and RTJ flanges to ASME B16.5, via Dammam, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to contractors, engineering offices and maintenance teams in Al Khobar, landed at King Abdulaziz Port in Dammam next door.",
 "Al Khobar had 409,549 residents in the city and 658,550 in the governorate in 2022, and forms the Dammam metropolitan area with Dammam and Dhahran. It is the residential and commercial core of that area; the King Fahd Causeway to Bahrain, about 25 km long, opened there in 1986, and KFUPM and Prince Mohammad bin Fahd University are in or near the city. King Abdulaziz Port in Dammam is a short road trip away.",
 "Many contractors and engineering firms that run plant work across the Eastern Province are based in Khobar. One RFQ can cover several sites; give each line its class, facing, grade and delivery point.",
 ['EPC and engineering contractors', 'Plant maintenance teams', 'Building services'],
 ["Can a Khobar office order for sites across the province?", "Yes. Mark the site against each line and state any case marking you need on the RFQ; the quote confirms what we can offer."],
 ['Khobar'], ('3', 600), ('F316', 600, 200), disp='Al Khobar'),

E('al-omran', 'Al-Omran', None, 'Eastern Province (Al-Ahsa Governorate)',
 "Flanges for Al-Omran in Al-Ahsa: weld neck, slip-on, blind and flat-face flanges to ASME B16.5 for farm, water and plant work, via Dammam. Get a quote.",
 "Remax Forge supplies forged flanges for farm, water and oil and gas maintenance work in Al-Omran, shipped from Mumbai to King Abdulaziz Port in Dammam.",
 "Al-Omran is a town in Al-Ahsa Governorate in the Eastern Province, which had 1,104,267 residents in 2022 and has its seat at Hofuf. The town had more than 49,000 people in 1997. Al-Ahsa International Airport is 25 km from the city centre, a railway station links the area with Riyadh and Dammam, and oil fields in Al-Ahsa reached a million barrels a day in the early 1960s. Flanges land at King Abdulaziz Port in Dammam and travel south by road.",
 "Oasis farms, wells and town water make up much of the work, with oil and gas maintenance alongside. Use flat faces on cast iron pumps, and mark sour lines and ring numbers for plant work.",
 ['Oasis farms and irrigation', 'Oil and gas maintenance', 'Municipal water'],
 ["Can Al-Omran and Hofuf lines ship together?", "Yes. One RFQ can carry both; mark the site against each line."],
 ['Al-Ahsa Governorate'], ('4', 150), ('F304', 300, 100)),

E('al-saih', 'Al-Saih', [23.8625, 47.675], 'Riyadh Province (Al-Kharj Governorate)',
 "Flanges for Al-Saih and Al-Kharj Industrial City: weld neck, slip-on, blind and threaded flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to factories, dairies and contractors in Al-Saih and Al-Kharj, shipped from Mumbai to Dammam and trucked inland.",
 "Al-Saih is the seat of Al-Kharj Governorate in Riyadh Province, 83 km south-east of Riyadh, with 373,177 residents in the governorate in 2022. Al-Kharj Industrial City, run by MODON, covers over 24 million m² with about 500 active factories making pharmaceuticals, chemicals, building materials, structural steel and electrical equipment, and the General Corporation for Military Industries has factories in Al-Saih. A railway links the governorate with Riyadh and the Gulf ports. King Abdulaziz Port in Dammam is roughly 390 km north-east in a straight line.",
 "Factories and dairy plants need process, steam, chilled water and clean-in-place lines. Name F316L for hygienic or chemical service, give the temperature for steam lines, and list blind flanges for future connections.",
 ['Industrial city factories', 'Dairy and food plants', 'Utilities and contractors'],
 ["Which grade for a dairy or pharmaceutical line?", "F316L is the usual choice for hygienic and chemical service; it is rated lower than F316 because of its low carbon content, so check the class against the line pressure and temperature."],
 ['Al-Kharj'], ('1-1/2', 150), ('F316L', 300, 150)),
])

X2 = {'tanomah': 'Contractors coming up from Abha or Bareq can put Tanomah lines on the same RFQ; mark each delivery point so the mountain road leg is quoted correctly.', 'tayma': 'Tabuk and Tayma orders can share a consignment from Yanbu; list each town against its lines, and add the date farm pump models so pump outlet flanges match.', 'layla': 'Contractors in Al-Aflaj often combine farm and municipal work; list each client separately on the RFQ so certificates and markings stay grouped by job.', 'al-qadeeh': 'Spares bought for stores should state the bin or tag reference you use, so each flange can be shelved and found later.'}
X = {'tabuk': 'Hospital and campus plant rooms often mix carbon steel and stainless on one list, so name the grade line by line rather than once for the whole order.', 'jubail': 'For shutdown work, send the line list early with the shutdown window; the quote states what can be forged in time, and spare blind flanges for isolation are worth adding to the same order.', 'khamis-mushait': 'Traders who restock regularly can send the same list format each time, grouped by type and class, which keeps quotes quick to compare. Stainless lines for food plants or hospitals should name F304 or F316L, and dairy or bottling buyers can ask for the certificate to show each heat in full.', 'king-khalid-military-city': 'Housing blocks this old often need replacement flanges that match the original layout, so measure the outside diameter, bolt circle and hole count of what is installed. Our Flange Dimension Finder turns those into the ASME size and class, and blind flanges can isolate a block while its lines are renewed.', 'yanbu': "Plants in Yanbu Al-Sina'iya usually issue their own material requisitions; quote references and line numbers from the requisition on the RFQ so each flange, its marking and its certificate can be traced back to the right line. Low-temperature lines may need A350 LF2 with impact testing instead of A105.", 'hotat-bani-tamim': 'Citrus orchards and greenhouse farms run long buried mains with many branch valves, so list each branch size and the blind flanges for capped ends. For campus buildings, give the class of the chilled water and fire lines separately, since they often differ, and name stainless where the water treatment calls for it.', 'jazan-economic-city': 'New industrial plots often order in phases. Each phase can be quoted on its own, with the same grades and markings as earlier phases so spares stay interchangeable. Utility corridors that carry seawater for cooling should name duplex or super duplex grades, while firewater rings are usually carbon steel Class 150 or 300.', 'al-omran': 'Farm pump stations here often sit beside older cast iron fittings, so flat faces and full-face gaskets prevent cracked flanges. For plant work, low-temperature or impact-tested service needs A350 LF2 rather than A105; say so on the RFQ, and give the hardness limit if the line is sour.', 'al-saih': 'Structural steel and electrical equipment makers in the industrial city mostly need utility flanges for compressed air, cooling water and fire lines. Military factory contractors should state the inspection and documentation their client sets on the RFQ, and the quote confirms what we can offer. Steam lines need the design temperature so the class can be checked.', 'udhailiyah': 'Compound services also need flanges for water, sewage, irrigation and fire lines, usually Class 150 carbon steel. Those can travel with the plant order but should be listed separately so certificates and markings are not mixed up. Low-temperature lines need A350 LF2 with impact tests, stated on the RFQ.', 'khobar': 'Engineering offices often send a bill of materials straight from the design model; that works, as long as each line shows type, NPS, class, facing, schedule and grade. Projects across the causeway in Bahrain can be quoted on the same RFQ with a separate delivery point. Universities and hospitals in the city buy Class 150 flanges for building services, usually in A105 or F316L.', 'jizan': 'Refinery buyers should quote the material requisition and line numbers so certificates can be traced to each line, and state any impact testing for cold service, where A350 LF2 replaces A105. For hydrogen or high-temperature lines the plant specification may call for chrome-moly grades such as F11 or F22; name them on the RFQ. Port and fish-landing services along the corniche need seawater grades and blind flanges for intake maintenance.', 'tayma': 'Archaeological sites and the museum need small water and fire lines, usually Class 150 slip-ons with blind flanges to close spare outlets. Date packing houses use stainless for washing lines; name F304 or F316L there. Long mains between farms are best bought with spare flanges for repairs, since the nearest stockist can be far away.', 'tanomah': 'Hotels and holiday homes in the mountains need fire, hot water and chilled water lines; give the class separately for each. Rainwater dams and storage tanks need large-bore flat-face or raised-face flanges with blind flanges for drain outlets. In cold winters at altitude, name the minimum design temperature so the grade suits it.', 'layla': 'Date and wheat farms in Al-Aflaj draw on deep wells with heavy pumps, so the flange on the rising main must match the pump outlet exactly. Workshops that repair pumps can order small mixed lots of slip-ons and blinds in A105. Where well water is hot or salty, F316L or duplex lasts longer than carbon steel. Give the well depth and pump head so the class can be checked.', 'al-qadeeh': 'Before ordering, check the existing joints: measure outside diameter, bolt circle, hole count and flange thickness, or read the marking stamped on the rim. Our Flange Dimension Finder turns those into the ASME size and class. Name the gasket type too, because raised-face, flat-face and ring-joint flanges are not interchangeable. If the line carries hydrocarbons or sour gas, state the hardness limit, and if it is cold service, ask for impact-tested A350 LF2 instead of A105.', 'irqah': 'Villas and small buildings in Irqah mostly need Class 150 flanges in small bores for pumps, water tanks and fire hydrants, with blind flanges to close spare tank outlets. Larger compounds add chilled water mains, where weld neck flanges suit bigger sizes. Contractors replacing old flanges should measure the outside diameter, bolt circle and hole count; our Flange Dimension Finder gives the ASME size and class. Stainless F316L suits treated water tanks and hot water. List each line with its building so a single delivery can be split on site.'}
for k, v in X.items(): B['saudi-arabia/' + k]['p'][1] += ' ' + v
for k, v in X2.items(): B['saudi-arabia/' + k]['p'][1] += ' ' + v

O = {
 'hotat-bani-tamim': 'A Gulf port, then by road through Riyadh, confirmed with your quote (sea freight)',
 'knowledge-economic-city-medina': 'Yanbu Commercial Port, Yanbu, then by road to Medina (sea freight)',
 'udhailiyah': 'King Abdulaziz Port, Dammam, then by road to Al-Ahsa (sea freight)',
 'al-qadeeh': 'The Saudi port that suits the site address, confirmed with your quote (sea freight)',
 'wadi-al-dawasir': 'The Saudi port that suits the site address, confirmed with your quote (sea freight)',
 'riyadh-al-khabra': 'A Gulf port, then by road to Al-Qassim, confirmed with your quote (sea freight)',
 'um-al-sahek': 'King Abdulaziz Port, Dammam, a short road leg away (sea freight)',
 'jubail': 'Jubail Commercial Port, Jubail, in the city (sea freight)',
 'khobar': 'King Abdulaziz Port, Dammam, a short road leg away (sea freight)',
 'al-omran': 'King Abdulaziz Port, Dammam, then by road to Al-Ahsa (sea freight)',
 'jizan': 'Port of Jazan, Jizan, in the city (sea freight)',
 'yanbu': 'Yanbu Commercial Port, Yanbu, in the city (sea freight)',
}
for k, v in O.items(): B['saudi-arabia/' + k]['port'] = v

# Self-check: limits, banned claims, unique generated FAQs, and computed port distances in the text.
import sys; sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import apply_towns as A
BAN = re.compile(r'aramco|galvanis|galvaniz|paint|coating|\bMOQ\b|minimum order|price|₹|\$|transit|ex-stock|24.48 h|API 6A|NORSOK|\bPED\b|ADNOC|orifice|puddle|EN 1092|45\+', re.I)
N = int(os.environ.get('N', len(B)))
assert len(B) == N, len(B)
gen = [b['faq'][i][1] for b in B.values() for i in (1, 2)]
assert len(gen) == len(set(gen)), 'repeated generated FAQ'
for k, b in B.items():
    assert len(b['mt']) <= 60 and len(b['md']) <= 155, (k, len(b['mt']), len(b['md']))
    assert len(b['faq']) == 3 and len(b['ind']) == 3 and len(b['p']) == 2, k
    txt = ' '.join([b['md'], b['intro'], *b['p'], *b['ind'], *[x for f in b['faq'] for x in f]])
    assert not BAN.search(txt), (k, BAN.search(txt).group())
    if 'port' not in b:
        t, _ = A.port_text('saudi-arabia', b['ll'], b['pk'])
        m = re.search(r'roughly (\d+) km (\S+) in', t)
        assert m and f'{m.group(1)} km {m.group(2)}' in b['p'][0], (k, t)
json.dump(B, open(os.path.join(os.path.dirname(__file__), 'sa8.json'), 'w'), ensure_ascii=False, indent=1)
print(len(B))
