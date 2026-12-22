# Day 15: 40 extra thin pages from extra_pages.csv (Kuwait 1, Oman 2, Qatar 31, Turkey 1, United States 5).
# Facts: English Wikipedia articles fetched 2026-12-18 (titles in "src"). Company names are left out on purpose.
# Flange data: flangeTools.js (ASME B16.5), read through node so the numbers match the site's tools.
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
HP = 'Hamad Port (sea freight) or Hamad International Airport (air cargo)'
HPS = ['Hamad Port', 'Hamad International Airport']
SP = (29.3525, 47.925278)  # Shuwaikh Port, Wikipedia infobox
SAS = [29.25667, 48.06278]  # Sabah Al-Salem, Wikipedia infobox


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
    d = A.km(ll[0], ll[1], *SP)
    if d < 6:
        return 'Shuwaikh Port on Kuwait Bay, only a few kilometres away'
    return f'Shuwaikh Port on Kuwait Bay, roughly {max(5, round(d / 5) * 5)} km {A.bearing(ll[0], ll[1], *SP)} in a straight line'


def E(key, city, ctry, region, md, intro, p1, p2, ind, faq, src, d, r, port, ll=None):
    mt = f'Flange Supplier in {city}, {ctry} | Remax Forge'
    if len(mt) > 60: mt = f'Flange Supplier in {city}, {ctry}'
    return key, dict(h1=mt.split(' | ')[0], mt=mt, md=md, intro=intro, region=region, p=[p1, p2], ind=ind,
                     faq=[faq, dim(*d), rate(*r)], src=src, ll=ll, pk=None, port=port)


def Q(slug, city, region, md, intro, p1, p2, ind, faq, src, d, r):
    return E('qatar/' + slug, city, 'Qatar', region, md, intro, p1, p2, ind, faq, src + HPS, d, r, HP)


B = dict([
# ---------------- Kuwait ----------------
E('kuwait/sabah-al-salem', 'Sabah Al Salem', 'Kuwait', 'Mubarak Al-Kabeer Governorate (13 blocks)',
 "Flanges for Sabah Al Salem homes, shops and schools in Mubarak Al-Kabeer: slip-on, threaded and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for plumbing contractors, building maintenance teams and traders in Sabah Al Salem, in Kuwait's Mubarak Al-Kabeer Governorate.",
 "Sabah Al Salem is an area of Mubarak Al-Kabeer Governorate with 139,163 residents in 2022, spread over 13 blocks. It is a mixed development where housing sits alongside commercial, educational and entertainment uses, at an elevation of about 7 m. Mishref lies to the north, Adan to the south, Sabhan to the west and Messila to the east and south-east. The area is named after Sheikh Sabah Al-Salim Al-Sabah, the 12th Ruler and second Emir of Kuwait. For sea freight, the nearest commercial port is " + ptxt(SAS) + ".",
 "Most enquiries from an area like this come from building services: water tanks and booster sets in houses, chilled-water and fire lines in schools and shopping blocks, and replacements on pump discharges. That work runs mainly on Class 150 slip-on and weld neck flanges in A105, threaded flanges on small-bore lines, and F316L where the water is for drinking. Blind flanges close off tee branches left for future extensions. If you are replacing an old flange, measure the outside diameter, the bolt circle and the number of bolt holes, and say whether the face is raised; the quote then confirms the matching ASME B16.5 size and class.",
 ['Villa plumbing and water tanks', 'School and mall building services', 'Mubarak Al-Kabeer maintenance traders'],
 ["Can you match a flange already fitted in a Sabah Al Salem house?", "Usually, yes. Send the outside diameter, bolt circle diameter, number and size of bolt holes and the facing of the old flange, with a photo if you have one. The quote confirms the ASME B16.5 size and class that mates with it, or tells you if it is a non-standard piece."],
 ['Sabah Al-Salem', 'Shuwaikh Port'], ('2', 150), ('A105', 150, 50),
 ptxt(SAS) + ' (sea freight); Kuwait International Airport for air cargo', SAS),

# ---------------- Oman ----------------
E('oman/al-madina-a-zarqa', "Al Madina A'Zarqa", 'Oman', 'Al Sawadi coast on the Gulf of Oman (planned city; closed down in 2012)',
 "Flanges for building, farm and utility work on the Al Sawadi coast, where the Blue City was planned: ASME B16.5 weld neck, slip-on and blind, 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for contractors and maintenance teams working around Al Sawadi, the stretch of coast where Al Madina A'Zarqa, the Blue City, was planned.",
 "Al Madina A'Zarqa, also called the Blue City, was planned as a new waterfront city on 32 km² of land with 16 km of coastline at Al Sawadi, about 45 minutes from Muscat. The plans included 20 hotels, hospitals, a university, shopping centres, a marina and schools, and the scheme was presented as support for the government's Vision 2020 aim of moving the economy away from fossil fuel. It never reached that size: the project came close to liquidation in 2010, and in 2012 it was bought by Oman's sovereign wealth fund and then closed down. This page therefore serves buyers on the Al Sawadi coast in general, not a finished city.",
 "Projects on this coast now come in smaller pieces than the original masterplan: houses, farm irrigation, water storage and the utility lines that serve them. That calls mainly for Class 150 slip-on and weld neck flanges in A105, with F316L or duplex F51 where pipework runs close to seawater or carries brackish water. Lap joint flanges with stub ends suit stainless lines that must be taken apart for cleaning, and blind flanges cap branches kept for later connections. Send the pipe material, size and schedule, and the quote sets the flange type, facing and bore.",
 ['Coastal villa and farm water systems', 'Brackish-water irrigation lines', 'Al Sawadi building contractors'],
 ["Is Al Madina A'Zarqa a finished city?", "No. The Blue City was planned for 32 km² at Al Sawadi, but after coming close to liquidation in 2010 it was bought by Oman's sovereign wealth fund in 2012 and closed down. We keep this page because buyers still search for it; orders for the Al Sawadi coast travel by sea to SOHAR Port and then by road to site."],
 ['Blue City, Oman'], ('2', 150), ('duplex F51', 150, 50), None, [23.78, 57.79]),

E('oman/jalan-bani-bu-hassan', 'Jalan Bani Bu Hassan', 'Oman', 'Ash Sharqiyah South Governorate (Wilayat of Jalan Bani Bu Hassan)',
 "Flanges for farm irrigation, village water supply and workshops in Jalan Bani Bu Hassan: ASME B16.5 slip-on, weld neck and blind, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for farm owners, water contractors and workshops in Jalan Bani Bu Hassan, a wilayat of Ash Sharqiyah South whose emblem is the date palm.",
 "Jalan Bani Bu Hassan is a wilayat of Ash Sharqiyah South Governorate, about 300 km from Muscat, with 44,593 residents in 2020 spread across some 87 settlements such as Falaj Al Mashaykh, Al Ghayn, Al Quhaid and Al Juwaira. It borders Al Kamel and Al Wafi to the north, Sur to the north-east, Badiyah and Al Mudhaibi to the west, Mahoot to the south-west, and Jalan Bani Bu Ali and the Arabian Sea to the east. The date palm is its emblem. The wilayat has about 32 aflaj, 25 of them still working, along with springs, the caves of Jebel Qahwan, Arabian oryx and the castles of Oulad Marshid and Al Flaij.",
 "Agriculture, animal husbandry, camel breeding and fishing are the traditional trades here, so most pipework serves water: borehole pumps, storage tanks, drip and sprinkler mains and the pumping stations of village supply networks. Those lines use Class 150 slip-on and weld neck flanges in A105, threaded flanges on small pump connections, and F316L where the groundwater is brackish. Blind flanges seal the ends of mains that may be extended later. Tell us the pipe material and schedule, or the old flange's dimensions, and the quote confirms the matching ASME B16.5 size.",
 ['Date farm irrigation', 'Village water supply pumping', 'Borehole and storage tank work'],
 ["Can flanges reach Jalan Bani Bu Hassan from an Omani port?", "Yes. The wilayat is in Ash Sharqiyah South, so goods come by sea to the Omani port that suits your address and then by road. Name the site or the receiving yard on the enquiry; the quote confirms the shipping basis and documents."],
 ['Jalan Bani Bu Hassan Province'], ('3', 150), ('A105', 150, 100),
 'The Omani port that suits the site address, then by road (sea freight)'),

# ---------------- Turkey ----------------
E('turkey/kocaeli', 'Kocaeli', 'Turkey', 'Kocaeli Province (Marmara Region)',
 "Flanges for Kocaeli and Gebze industry on the Gulf of İzmit: ASME B16.5 weld neck, blind and slip-on flanges, A105 to duplex, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for plant engineers, fabricators and stockists in Kocaeli Province, from the industrial parks of Gebze to the port facilities of the Gulf of İzmit.",
 "Kocaeli Province covers 3,397 km² at the eastern end of the Sea of Marmara, wrapped around the Gulf of İzmit, and had 2,102,907 residents in 2023. Its capital is İzmit, though Gebze has overtaken it as the largest district by population. The province borders Istanbul and the Marmara to the west, the Black Sea to the north, Sakarya to the east, Bursa to the south and Yalova to the south-west, and the size and natural conditions of the Bay of İzmit allow extensive port facilities; it is called the industrial capital of Turkey. Gebze, 65 km south-east of Istanbul, has about 407,000 people, ten industrial parks and 1,384 companies employing more than 130,000 workers.",
 "Plants in a province this industrial need flanges across the full range: Class 150 and 300 weld neck and slip-on flanges in A105 for utilities, Class 600 to 1500 weld necks and ring-joint flanges for process and steam lines, F316L and duplex F51 for chemical and seawater duty, and A350 LF2 where lines run cold. Fabricators serving the industrial parks usually want a spread of sizes from NPS 1/2 to 24 in one consignment. Send the line list with grade, class, facing and schedule; each flange is traceable to an EN 10204 3.1 certificate, and 3.2 with third-party inspection can be quoted.",
 ['Gebze industrial park plants', 'Chemical and process plant maintenance', 'Gulf of İzmit port engineering'],
 ["Do you ship to Gebze as well as İzmit?", "Yes. Both towns sit on the Gulf of İzmit, so consignments can come by sea to port facilities on the bay and then by road. Gebze is at the northern end of the Osman Gazi Bridge across the gulf, and Marmaray rail runs from there to Istanbul's European side; name the delivery town and the quote confirms the route."],
 ['Kocaeli Province', 'Gebze'], ('6', 600), ('F316L', 600, 100),
 'Port facilities on the Gulf of İzmit (sea freight)'),

# ---------------- United States ----------------
E('united-states/chicago', 'Chicago', 'Illinois', 'Cook County, Illinois (Chicago metropolitan area)',
 "Flanges for Chicago plants, utilities and building services: ASME B16.5 weld neck, slip-on, blind and socket weld, A105 to F316L, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for distributors, mechanical contractors and plant engineers in Chicago and across its metropolitan area on Lake Michigan.",
 "Chicago, the seat of Cook County, is the third-most populous city in the United States, with 2.74 million residents at the 2020 census, on the western shore of Lake Michigan; its metropolitan area has about 9.62 million. Its economy is diverse, with no single industry employing more than 14% of the workforce, and the metro area has the third-largest science and engineering workforce in the nation. The Port of Chicago is run by the Illinois International Port District, whose facilities centre on Calumet Harbor and include Iroquois Landing at the mouth of the Calumet River, grain and bulk liquid storage along Lake Calumet, and Foreign Trade Zone No. 22.",
 "A diversified economy means mixed orders: Class 150 slip-on and weld neck flanges for HVAC, fire protection and process cooling in commercial buildings, Class 300 and 600 weld necks for steam and industrial plant, socket weld and threaded flanges on small-bore utility lines, and F304L or F316L stainless for food, pharmaceutical and laboratory systems. Distributors stocking for the region can combine sizes from NPS 1/2 to 24 in one container. State the ASME B16.5 class, facing, bore schedule and grade on each line; every flange is supplied with an EN 10204 3.1 certificate traced to its heat.",
 ['Lake Michigan industrial plants', 'Commercial HVAC and fire protection', 'Midwest pipe and valve distributors'],
 ["Can flanges for Chicago come in through the Port of Chicago?", "They can come by ship or barge into the Port of Chicago, or by sea to a US East or Gulf Coast port and then by rail. Name the port of entry, your customs broker if you use one, and the Incoterm; the quote confirms the routing and documents."],
 ['Chicago'], ('8', 150), ('F304', 300, 100),
 "Port of Chicago, or a US East or Gulf Coast seaport and then rail (sea freight); O'Hare International Airport for air cargo"),

E('united-states/corpus-christi', 'Corpus Christi', 'Texas', 'Nueces County, Texas (Corpus Christi Bay)',
 "Flanges for Corpus Christi oil, petrochemical and port terminal work: ASME B16.5 weld neck, RTJ and blind flanges, A105 to duplex, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for refinery contractors, terminal operators and distributors in Corpus Christi, the Gulf Coast city on Corpus Christi Bay.",
 "Corpus Christi is the eighth-most populous city in Texas, with 317,247 residents in a July 2025 estimate, and the seat of Nueces County. It lies where Nueces Bay meets Corpus Christi Bay, at the centre of a metropolitan area of about 442,600 people. The Port of Corpus Christi is one of the largest ports in the United States by total waterborne tonnage and one of the leading export points for American energy, along with agricultural products and general cargo. The local economy rests on energy, oil and petrochemicals, manufacturing, healthcare, tourism and maritime commerce, and the city is home to Naval Air Station Corpus Christi.",
 "Refining, petrochemical and export terminal work asks for heavier flanges than building trades: Class 300 to 1500 weld necks and ring-joint flanges in A105 for hydrocarbon lines, A350 LF2 where liquefied gas runs cold, and duplex F51 or F316L on seawater cooling and chemical duty. Sour service lines can be supplied to NACE MR0175 on request. Blinds and long weld necks complete most turnaround lists. Send the line class, grade, facing and bore schedule for each item, and say whether you need PMI or third-party inspection; each flange carries its heat number on the EN 10204 3.1 certificate.",
 ['Gulf Coast refinery turnarounds', 'Energy export terminal piping', 'Corpus Christi Bay petrochemical plants'],
 ["Do you supply ring-joint flanges for Corpus Christi plant work?", "Yes. RTJ weld neck and blind flanges are made to ASME B16.5 with the groove machined for the ring number your class and size require. Give the ring number or the class and size, the grade and the bore schedule, and the quote confirms each item with its certificate."],
 ['Corpus Christi, Texas'], ('6', 900), ('A105', 900, 100),
 'Port of Corpus Christi (sea freight); Corpus Christi International Airport for air cargo'),

E('united-states/new-orleans', 'New Orleans', 'Louisiana', 'Orleans Parish, Louisiana (Mississippi River)',
 "Flanges for New Orleans refining, petrochemical and offshore service work: ASME B16.5 weld neck, blind and RTJ, A105 to duplex, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for river terminal operators, fabrication yards and distributors in New Orleans and along the lower Mississippi River in Louisiana.",
 "New Orleans had 383,997 residents at the 2020 census and is coextensive with Orleans Parish, set on the Mississippi River in Louisiana. The Port of New Orleans is the fifth-largest port in the United States by volume, and the neighbouring Port of South Louisiana is the world's busiest by bulk tonnage; together they form the fourth-largest port system in the country. The region holds a significant share of the nation's oil refining and petrochemical capacity, and the city serves as a base for onshore and offshore oil and gas activity.",
 "Offshore service bases and river terminals need flanges that stand up to salt water and frequent handling: duplex F51 and F316L for seawater and firewater, Class 600 to 2500 weld necks and ring-joint flanges for high-pressure gas and process lines, and A105 blinds for isolation. Refineries and petrochemical plants upriver order Class 300 weld necks in A105 and alloy grades such as F11 and F22 for hot service, with NACE MR0175 compliance where hydrogen sulphide is present. List each item with class, facing, grade and schedule; the quote states the certificate, PMI and inspection supplied for every line.",
 ['Offshore service bases and fabrication yards', 'Mississippi River bulk terminals', 'Upriver refining and petrochemicals'],
 ["Which port do flanges for New Orleans arrive at?", "Usually the Port of New Orleans itself, on the Mississippi, the fifth-largest US port by volume. For sites upriver, delivery can be routed through the Port of South Louisiana or by road from New Orleans; name the site and the Incoterm, and the quote confirms the routing."],
 ['New Orleans'], ('4', 1500), ('duplex F51', 300, 100),
 'Port of New Orleans on the Mississippi River (sea freight); New Orleans International Airport for air cargo'),

E('united-states/pittsburgh', 'Pittsburgh', 'Pennsylvania', 'Allegheny County, Pennsylvania (county seat)',
 "Flanges for Pittsburgh steel, energy, hospital and campus work: ASME B16.5 weld neck, slip-on and blind flanges, A105 to F316L, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for engineering firms, mill maintenance crews and distributors in Pittsburgh, where the Allegheny and Monongahela rivers join to form the Ohio.",
 "Pittsburgh is the county seat of Allegheny County in south-western Pennsylvania, a city of 302,971 people at the 2020 census within a metropolitan area of more than 2.43 million. It stands where the Allegheny and Monongahela rivers meet to form the Ohio. Long known as the Steel City, it has since built an economy around robotics, healthcare, nuclear engineering, biomedical research, finance and education. Its rivers still carry freight: the Port of Pittsburgh was the 20th-largest port in the United States, moving about 34 million short tons of river cargo in 2011, and ranked ninth by domestic trade.",
 "Steel mills and metal processors still run hot gas, cooling water and hydraulic lines that use Class 300 and 600 weld neck flanges in A105, or F11 and F22 alloy where temperatures climb. Hospitals and university campuses order Class 150 slip-on and weld neck flanges for steam, chilled water and fire protection, and laboratories want F316L. Engineering firms working on power projects often ask for full traceability: each flange carries its heat number on an EN 10204 3.1 certificate, with 3.2 and third-party inspection on request. Send the specification sheet and we quote each line against it.",
 ['Steel mill and metals maintenance', 'Hospital and campus steam plants', 'Three Rivers engineering firms'],
 ["How do flanges reach Pittsburgh from India?", "Pittsburgh is inland, so flanges come by sea to a US East Coast or Gulf Coast port and then by rail or road. River barges on the Ohio are another option for heavy lots. Name the port of entry you prefer and the Incoterm; the quote confirms the routing."],
 ['Pittsburgh'], ('10', 300), ('A105', 600, 300),
 'A US East Coast or Gulf Coast seaport, then rail or road to Pittsburgh (sea freight)'),

E('united-states/tulsa', 'Tulsa', 'Oklahoma', 'Tulsa County, Oklahoma (county seat)',
 "Flanges for Tulsa oil and gas, refining and equipment makers: ASME B16.5 weld neck, RTJ, blind and slip-on flanges, A105 to duplex, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for manufacturers, oilfield equipment builders and distributors in Tulsa, the former Oil Capital of the World in north-east Oklahoma.",
 "Tulsa is Oklahoma's second-largest city, with 413,066 residents at the 2020 census, and the seat of Tulsa County, at the heart of a metropolitan area of about 1.06 million. For most of the 20th century it held the nickname Oil Capital of the World, and the US Oil and Gas Association was founded there in 1917. Its manufacturers account for about 60% of Oklahoma's exports. The Tulsa Port of Catoosa sits at the head of the McClellan-Kerr Arkansas River Navigation System, which links the city by the Verdigris and Arkansas rivers to the Mississippi and the Gulf.",
 "Equipment makers that build skids and process packages for oil and gas need mixed orders: Class 150 to 600 weld neck and slip-on flanges in A105, Class 900 to 2500 weld necks and ring-joint flanges for gas and high-pressure skids, and duplex F51 or F316L where the end user specifies it. Refinery maintenance asks for alloy F11, F22 or F91 on hot service. Send the drawing or line list with class, facing, grade and bore schedule; each flange comes with an EN 10204 3.1 certificate traced to its heat, and PMI or third-party inspection can be added.",
 ['Oil and gas equipment makers', 'Skid and process package fabricators', 'Arkansas River navigation terminals'],
 ["Can flanges for Tulsa come by barge to the Port of Catoosa?", "It is possible: cargo can move up the McClellan-Kerr Arkansas River Navigation System to the Tulsa Port of Catoosa. Road or rail from a Gulf Coast port is the other route. Tell us the delivery address and the Incoterm, and the quote confirms which route applies."],
 ['Tulsa, Oklahoma'], ('3', 2500), ('A105', 1500, 200),
 'A US Gulf Coast seaport, then road or rail to Tulsa (sea freight); Tulsa International Airport for air cargo'),

# ---------------- Qatar ----------------
Q('ad-dawhah-al-jadidah', 'Ad Dawhah al Jadidah', 'Doha Municipality (Zone 15)',
 "Flanges for Ad Dawhah al Jadidah compounds and apartment blocks in central Doha: slip-on, weld neck and blind flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for maintenance firms, MEP contractors and building owners in Ad Dawhah al Jadidah, the central Doha district beside B Ring Road.",
 "Ad Dawhah al Jadidah is a 0.5 km² district in Zone 15 of Doha, home to 13,059 people at the 2010 census, mostly in residential compounds and apartment blocks. B Ring Road separates it from Fereej Bin Durham and Najma to the south; Rawdat Al Khail lies to the south-west, Fereej Abdel Aziz across Rawdat Al Khail Street to the west, Mushayrib and Al Asmakh across Ahmed Bin Mohammed Bin Thani Street to the north, and Old Al Ghanim across Airport Street to the east. Al Doha Al Jadeda station on the Red Line, opened on 8 May 2019, stands at the junction of B Ring Road and Airport Street, and the Al Hilal Building is on Al Dhahran Street.",
 "Compounds and apartment blocks keep their pipework in plant rooms and risers: booster pumps, water tanks, chilled-water risers and fire mains. Most of it runs on Class 150 slip-on and weld neck flanges in A105, threaded flanges on small-bore connections and F316L on drinking-water lines. When a flange fails in an older building, send the outside diameter, bolt circle and number of bolt holes of the piece being replaced, so the new one bolts straight on. Blind flanges for capped risers can go on the same quote.",
 ['Residential compound plant rooms', 'Apartment riser and pump-room repairs', 'Doha facility management firms'],
 ["Can you match a flange already fitted in an Ad Dawhah al Jadidah building?", "In most cases, yes. Measure the outside diameter, bolt circle, number and size of bolt holes and the facing, and add a photo. The quote confirms the matching ASME B16.5 size and class, or flags a non-standard piece that needs a drawing."],
 ['Ad Dawhah al Jadidah'], ('3', 150), ('A105', 150, 100)),

Q('al-thumama-al-wakrah', 'Al Thumama Al Wakrah', 'Doha and Al Wakrah municipalities (Zones 46 and 47)',
 "Flanges for Al Thumama villas, housing blocks and service buildings on the Doha and Al Wakrah boundary: ASME B16.5 slip-on, weld neck and blind, 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for villa contractors, maintenance teams and MEP firms in Al Thumama, the district split between Doha and Al Wakrah municipalities.",
 "Al Thumama straddles the boundary of Doha and Al Wakrah municipalities across Zones 46 and 47, covering about 7 km² at an elevation of 12 m. The 2010 census counted 16,596 residents, 3,451 housing units and 124 establishments, with men making up 63% of the population; most residents are Qataris and Arab expatriates. Airport Street and Al Fadail Street are its main roads, and two bus lines from Al Ghanim Bus Station end here. Al Thumama Stadium, a 2022 World Cup venue with 40,000 seats, was designed by the Qatari architect Ibrahim Jaidah in the shape of the gahfiya, the traditional woven cap.",
 "Villas and housing blocks here need Class 150 flanges for water tanks, booster pumps, irrigation and air-conditioning plant: slip-on and weld neck in A105, threaded flanges on small-bore lines and F316L where the water is for drinking. Larger venues and service buildings add fire mains and chilled-water headers, where weld neck flanges and blinds for future branches are standard. Send the pipe size, schedule and grade for each line, or the old flange's dimensions, and the quote confirms the ASME B16.5 size, class and facing.",
 ['Villa water and irrigation systems', 'Venue fire main and chilled-water work', 'Al Wakrah boundary housing maintenance'],
 ["Do you deliver to the Al Wakrah side of Al Thumama?", "Yes. Flanges arrive through Hamad Port or Hamad International Airport whichever side of the boundary the site is on; only the final road delivery changes. Give the street, zone number and receiving contact, and the quote confirms the delivery basis."],
 ['Al Thumama (Doha)'], ('4', 150), ('F316L', 150, 50)),

Q('as-salatah', 'As Salatah', 'Doha Municipality (Zone 18)',
 "Flanges for As Salatah commercial and government buildings in Doha: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for MEP contractors, facility managers and maintenance teams in As Salatah, the commercial district of Doha near Hamad International Airport.",
 "As Salatah is a 0.4 km² district in Zone 18 of Doha, mainly commercial and close to Hamad International Airport. It takes its name from the Sulaiti tribe, and in the early 1900s it was the seat of government under Sheikh Jassim bin Mohammed Al Thani, until the seat moved to central Doha in 1923. In the 1970s the whole district was redeveloped under a master plan for Doha to modernise the cityscape. Today it holds the Civil Aviation Authority and the National Museum of Qatar, while Al Sulaiti House, built in the mid-20th century, is home to the Qatar Folkloric Troupe.",
 "Museums, offices and government buildings run large chilled-water, fire protection and domestic water systems, and they expect documented parts. Those lines use Class 150 and 300 weld neck flanges in A105 on headers, slip-on flanges on branch lines and F304L or F316L on water treatment and drinking-water service, with blind flanges for future connections. Each flange carries its heat number on an EN 10204 3.1 certificate, and third-party inspection can be added when a consultant asks for it. Send the approved material list and the quote follows it line by line.",
 ['Museum and gallery building services', 'Government office HVAC maintenance', 'Airport-side commercial buildings'],
 ["Can you supply flanges that match a consultant's approved material list for As Salatah?", "Yes. Send the approved list or specification with grade, class, facing and schedule for each item. The quote follows it line by line and names the certificate for each flange, so the submittal can go to the consultant without retyping."],
 ['As Salatah'], ('6', 150), ('F304', 150, 100)),

Q('barahat-al-jufairi', 'Barahat Al Jufairi', 'Doha Municipality (Zone 5)',
 "Flanges for heritage restoration and old-town buildings in Barahat Al Jufairi, central Doha: ASME B16.5 threaded, slip-on and blind flanges, 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for restoration contractors, building maintenance teams and traders in Barahat Al Jufairi, a 0.09 km² quarter of old Doha.",
 "Barahat Al Jufairi is a 0.09 km² district in Zone 5 of Doha. It is named after the Al Jufairi tribe, and baraha means a public space; the area was once a central marketplace of the old town. Al Ahli Sports Club had its headquarters here when it was founded in 1950. Two old houses survive: the Mohammed Said Nasrallah House, built in the late 19th or early 20th century on a 21 by 27 m plot with eleven rooms and wind towers, restored in 1981, and the two-storey Ismail Mandani House of 1925, with fifteen rooms on its ground floor.",
 "Old-town buildings bring unusual pipework jobs: replacing corroded water and drainage connections in restored houses, fitting new chilled-water and fire lines behind heritage walls, and serving small shops and workshops. Most of it is small bore, so threaded and socket weld flanges in A105 or F316L do much of the work, with Class 150 slip-on flanges on pump sets and blinds where old lines are capped. Send sizes, schedules and the facing you need; if the old part is an unusual size, a sketch with dimensions lets the quote confirm whether a standard ASME B16.5 flange will fit.",
 ['Heritage house restoration', 'Old souq shop and workshop plumbing', 'Small-bore water and drainage repairs'],
 ["Do you supply small-bore flanges for restoration work in Barahat Al Jufairi?", "Yes. Threaded and socket weld flanges from NPS 1/2 to 2 in A105 or F316L are standard items. List each size with its class, facing and the pipe it must suit, and the quote confirms the matching ASME B16.5 parts and certificates."],
 ['Barahat Al Jufairi'], ('1', 150), ('F316L', 150, 100)),

Q('dahl-al-hamam', 'Dahl Al Hamam', 'Doha Municipality (Zone 32)',
 "Flanges for Dahl Al Hamam villas, park irrigation and community buildings in Doha: ASME B16.5 slip-on, weld neck and blind, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for villa owners, landscaping contractors and maintenance firms in Dahl Al Hamam, the Doha district named after its pigeon cavern.",
 "Dahl Al Hamam is a 1.4 km² district of Doha that forms Zone 32 together with Madinat Khalifa North, which adjoins it to the south-west; the zone had 12,364 residents. The name joins dahl, a cavern, and hamam, pigeon, after the cavern in the north of its public park. The park has more than 50 kinds of ornamental plants, many not native to Qatar, an amphitheatre for concerts and plays, and three playgrounds for children of different ages. The district also has the Qatar Social Cultural Centre for the Blind, and Al Markhiya Street and Al Shamal Road run past it.",
 "Parks and villa gardens depend on irrigation pumps, filters and buried mains, where Class 150 slip-on and weld neck flanges in A105 connect pumps and valves, and F316L suits treated water. Community buildings add domestic water, fire and air-conditioning lines; villas mostly need threaded and small slip-on flanges on tank and pump connections. Blind flanges seal spare outlets on irrigation headers. Send the pipe material, size and schedule, plus the pump or valve flange it must meet, and the quote confirms each ASME B16.5 size and class.",
 ['Park irrigation pump stations', 'Villa tank and pump connections', 'Community centre building services'],
 ["Do you make flanges for irrigation pumps in Dahl Al Hamam gardens and parks?", "Yes. Pump and valve connections on irrigation mains usually take Class 150 slip-on or weld neck flanges in A105, or F316L on treated water. Give the pump outlet size, pipe schedule and facing, and the quote confirms the matching parts."],
 ['Dahl Al Hamam'], ('2-1/2', 150), ('A105', 150, 150)),

Q('fereej-al-amir', 'Fereej Al Amir', 'Al Rayyan Municipality (Zone 54)',
 "Flanges for Fereej Al Amir homes and building services in Al Rayyan, next to Al Sadd: ASME B16.5 slip-on, weld neck and blind, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for plumbing contractors, villa maintenance teams and traders in Fereej Al Amir, the Al Rayyan district between Luaib and Al Sadd.",
 "Fereej Al Amir is a 2.7 km² district of Al Rayyan Municipality, standing at an elevation of 24 m. In the 2015 census it was counted in Zone 54, which had 24,593 residents across Fereej Al Amir, Baaya, Muraikh, Luaib, Fereej Al Soudan and Mehairja. Luaib borders it to the west, Fereej Al Soudan and Mehairja to the south, Al Sadd in Doha Municipality to the east and Old Al Rayyan to the north, which places the district right on the line between the two municipalities.",
 "Building-services work is the usual source of flange orders here: water tanks and booster pumps, chilled-water air-conditioning plant, fire hydrant and sprinkler lines, and the occasional garden irrigation set. Class 150 slip-on flanges in A105 cover most pump and tank connections, weld neck flanges suit fire mains that see pressure testing, and threaded flanges handle small-bore domestic lines. For drinking water, specify F316L or F304L stainless. When ordering a replacement, the outside diameter, bolt circle diameter and bolt-hole count of the old flange are enough for the quote to confirm the matching ASME B16.5 size and class.",
 ['Villa booster pump and tank work', 'Fire hydrant and sprinkler lines', 'Rayyan and Sadd building maintenance'],
 ["Which flange class do Fereej Al Amir building water systems need?", "Most domestic water, irrigation and air-conditioning lines in villas and apartment blocks run at Class 150. Fire mains or pump discharges with higher test pressures may need Class 300; check the system design pressure and the quote confirms the class against ASME B16.5 ratings."],
 ['Fereej Al Amir'], ('1-1/2', 150), ('A105', 300, 50)),

Q('fereej-al-asiri', 'Fereej Al Asiri', 'Al Rayyan Municipality (Zone 56, on the Doha border)',
 "Flanges for Fereej Al Asiri shops, offices and training centres on the Doha border: ASME B16.5 slip-on, weld neck, threaded, blind, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for MEP contractors, shop fit-out teams and maintenance firms in Fereej Al Asiri, the Al Rayyan district on the Doha border.",
 "Fereej Al Asiri, often just called Al Asiri, is a district of Al Rayyan Municipality in Zone 56. It lies on the border with Doha Municipality and so counts as part of the Doha Metropolitan Area. Al Mamoura borders it to the south, New Salata to the east and Fereej Al Nasr to the north. Its best-known landmark is the Al Asiri Interchange. The district also holds the Al Faleh Training Centre, affiliated to Doha Academy, and a busy row of businesses off Usama bin Munqith Street.",
 "Shops, offices and training centres each bring their own pipework jobs. Shop and restaurant fit-outs need threaded and socket weld flanges for water and drainage connections; training and office buildings run Class 150 chilled-water and fire lines with weld neck and slip-on flanges; and the plant rooms behind them need tank and booster-pump flanges in A105 or F316L. Blind flanges close off spare branches for later tenants. Send a list with size, class, facing, schedule and grade for each item, and the quote gives one line per flange with the certificate it carries.",
 ['Shop and office fit-outs', 'Training centre building services', 'Usama bin Munqith Street businesses'],
 ["Can one quote cover flanges for several Fereej Al Asiri shop fit-outs?", "Yes. List the items per shop or unit, with size, class, facing and grade, and the quote keeps them as separate groups so each fit-out has its own lines and certificates. Marking and labelling per unit can be asked for on the RFQ; the quote confirms what is offered."],
 ['Fereej Al Asiri'], ('1-1/4', 150), ('F304', 150, 150)),

Q('fereej-al-asmakh', 'Fereej Al Asmakh', 'Doha Municipality (Zone 5)',
 "Flanges for Fereej Al Asmakh restoration and old Doha buildings beside Souq Waqif: ASME B16.5 threaded, slip-on, weld neck and blind, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for restoration contractors, MEP subcontractors and building owners in Fereej Al Asmakh, one of the oldest districts of Doha.",
 "Fereej Al Asmakh is a 0.77 km² district in Zone 5 of Doha and one of the city's oldest, set beside Souq Waqif, Al Najada and Msheireb Downtown Doha. In 2024 the Public Works Authority began a restoration programme, part of the Doha Central District project, that divides the area into three zones and conserves historic buildings such as Doha Palace, the Amna bint Wahab School, Sheikh Fahad's Palace and the Cultural Gallery, alongside old houses and mosques. Builders are using traditional methods, wooden beams and palm-frond roofs, with modern reinforcement, and the streets and alleys are being repaved in granite.",
 "Restoration work hides modern services inside old walls: new water, drainage, fire and air-conditioning lines have to fit narrow chases and small plant rooms. That favours compact parts such as threaded and socket weld flanges in A105 or F316L on small-bore lines, Class 150 slip-on and weld neck flanges on pump and chiller connections, and blinds where services are left ready for later fit-out. Heritage consultants usually want full traceability, so each flange carries its heat number on an EN 10204 3.1 certificate. Send the services drawings or a list, and the quote matches each item.",
 ['Heritage quarter restoration services', 'Old Doha house conversions', 'Souq-side shop and cafe plumbing'],
 ["Can you supply flanges with traceable certificates for Fereej Al Asmakh restoration contracts?", "Yes. Every flange carries a heat number that matches its EN 10204 3.1 certificate, and 3.2 certification with third-party inspection can be quoted when the consultant asks for it. Give the specification with your list and the quote names the certificate on each line."],
 ['Fereej Al Asmakh'], ('3/4', 150), ('F316L', 150, 150)),

Q('fereej-al-manaseer', 'Fereej Al Manaseer', 'Al Rayyan Municipality (Zone 55)',
 "Flanges for Fereej Al Manaseer homes, park irrigation and metro-side works in Al Rayyan: ASME B16.5 slip-on, weld neck and blind, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for contractors, irrigation installers and maintenance teams in Fereej Al Manaseer, a small district of Al Rayyan beside Muaither.",
 "Fereej Al Manaseer is a 0.3 km² district of Al Rayyan Municipality at an elevation of 22 m. The 2015 census placed it in Zone 55, which had 283,675 residents over 82.4 km², shared with Bu Sidra, Al Aziziya, Al Waab, Fereej Al Soudan, New Fereej Al Ghanim, Fereej Al Murra, Muaither, Al Sailiya and Al Mearad. Bu Sidra lies to its south, Al Aziziya to the east, Baaya to the north and Muaither to the north and west. An underground Al Manaseer station on the Gold Line of the Doha Metro is under construction in Phase 2A, and Fereej Al Manaseer Park lies on Al Hummaid Street.",
 "Construction around a new metro station brings temporary dewatering lines, utility diversions and permanent drainage, all of which use flanged joints that can be taken apart. Class 150 slip-on and weld neck flanges in A105 suit water and drainage, blinds close off lines between stages, and F316L serves drinking and treated water. The park's irrigation pumps and the district's homes add a steady run of small replacements. Send the pipe size, schedule and grade for each line, and the quote confirms the ASME B16.5 part and the certificate supplied.",
 ['Metro-side utility diversions', 'Park irrigation pumps', 'Zone 55 home maintenance'],
 ["Do you supply blind flanges to cap lines between work stages in Fereej Al Manaseer?", "Yes. Blind flanges in A105 or stainless are made in the same size, class and facing as the flange they close, so a line can be capped safely between stages. Give the size, class and facing of each, and the quote confirms the parts and certificates."],
 ['Fereej Al Manaseer', 'Al Rayyan'], ('8', 150), ('A105', 150, 200)),

Q('fereej-al-murra', 'Fereej Al Murra', 'Al Rayyan Municipality (Zone 55)',
 "Flanges for Fereej Al Murra homes and workshops beside Doha Industrial Area: ASME B16.5 weld neck, slip-on, socket weld and blind, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for workshops, fabricators and building contractors in Fereej Al Murra, the Al Rayyan district on the northern edge of Doha Industrial Area.",
 "Fereej Al Murra is a 1.1 km² district of Al Rayyan Municipality at an elevation of 27 m, named after the Al Murrah tribe, who settled the area in the 1960s. The 2015 census counted it in Zone 55, which had 283,675 residents and also takes in Bu Sidra, Al Aziziya, Al Waab, Fereej Al Soudan, Muaither, Al Mearad, New Fereej Al Ghanim, Fereej Al Manaseer and Al Sailiya. Bu Sidra borders it to the west, the Doha Industrial Area to the south, Ain Khaled to the east and south-east, New Fereej Al Ghanim to the east and Al Aziziya to the north.",
 "With the industrial area next door, buyers here range from households to fabrication shops. Workshops order weld neck, socket weld and slip-on flanges in A105 for skids, pump sets and compressed-air lines, often in Class 300 and 600, plus F316L for food and water equipment. Homes need Class 150 slip-on and threaded flanges on tanks and pumps. Fabricators can combine several jobs in one enquiry, with every flange traceable by heat number to its 3.1 certificate; ask on the RFQ for job-wise marking and the quote confirms what is offered.",
 ['Industrial area fabrication shops', 'Skid and pump-set builders', 'Al Murra household plumbing'],
 ["Can Fereej Al Murra workshops order Class 300 and 600 flanges for fabrication?", "Yes. Weld neck, socket weld, blind and slip-on flanges are made in Class 150 to 2500 to ASME B16.5. Give size, class, facing, bore schedule and grade for each, and the quote confirms the parts with their 3.1 certificates."],
 ['Fereej Al Murra'], ('2', 300), ('A105', 600, 100)),

Q('fereej-al-nasr', 'Fereej Al Nasr', 'Doha Municipality (Zone 39)',
 "Flanges for Fereej Al Nasr shops, clinics and restaurants on Al Nasr Street, Doha: ASME B16.5 threaded, slip-on and blind flanges, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for shopfitters, clinic maintenance teams and building owners in Fereej Al Nasr, the busy commercial district of Doha around Al Nasr Street.",
 "Fereej Al Nasr, often called simply Al Nasr, is a 0.6 km² district of Doha Municipality, listed as district 40 and part of Zone 39 with Al Sadd and New Al Mirqab; the zone had 23,853 residents. Fereej means neighbourhood, and Al Nasr is the name of the first tribe to settle the area. Al Nasr Street, one of its main roads, is known for its dense run of commercial premises: the first private hospital in Qatar, barber shops, tailors, electronics and stationery shops, and several international restaurants.",
 "Street-front businesses keep their pipework compact: water heaters and small booster pumps, kitchen water and drainage in restaurants, water treatment in clinics, and fire sprinklers in the floors above. That calls mostly for threaded and socket weld flanges from NPS 1/2 to 2, Class 150 slip-on flanges on pump sets, and F316L stainless where hygiene or water quality matters. Blind flanges cap branches left for future tenants. Send a list by shop or floor, with size, class, facing and material, and the quote returns each line with its certificate.",
 ['Al Nasr Street shopfitting', 'Clinic water treatment rooms', 'Restaurant kitchen services'],
 ["Which flanges suit a restaurant or shop refit on Al Nasr Street?", "Mostly threaded and socket weld flanges on small water lines, Class 150 slip-on flanges on pumps and heaters, and blinds for capped branches, in A105 or F316L. Give sizes and facing, plus the outside diameter and bolt circle of any part you must match, and the quote confirms each item."],
 ['Fereej Al Nasr (Doha)', 'New Al Mirqab'], ('1/2', 150), ('F316', 150, 50)),

Q('fereej-al-soudan', 'Fereej Al Soudan', 'Al Rayyan Municipality (Zones 54 and 55)',
 "Flanges for Fereej Al Soudan homes and building services in Al Rayyan, on the Gold Line: ASME B16.5 slip-on, weld neck and blind, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for villa contractors, MEP firms and maintenance teams in Fereej Al Soudan, the residential district of Al Rayyan along Al Waab Street.",
 "Fereej Al Soudan is a mainly residential 3.5 km² district of Al Rayyan Municipality, at an elevation of 23 m, split across Zones 54 and 55. Its name comes from the Al-Suwaidi tribe. Al Waab lies to the south, linked by Al Waab Street, and Fereej Al Nasr and Al Sadd lie to the east. Al Soudan station, underground on the Gold Line of the Doha Metro, opened on 25 November 2019 on Al Waab Street between Joaan and Al Waab stations. The district has a family park with a playground and a football pitch, and planners have marked it for a district centre alongside the Al Rayyan South Metropolitan Centre and the Al Sadd Town Centre.",
 "Residential streets generate steady maintenance: villa water tanks and booster pumps, garden irrigation, chilled-water plant in apartment blocks and fire lines in the larger buildings. For that work, Class 150 slip-on and weld neck flanges in A105 are the norm, with F304L or F316L on drinking water and threaded flanges on small pump connections. Blind flanges keep spare outlets sealed until a new connection is needed. Send the pipe size and schedule, or measure the flange being replaced, and the quote confirms the ASME B16.5 size, class and facing.",
 ['Al Waab Street villa maintenance', 'Apartment chilled-water plant', 'Family park irrigation'],
 ["What should I send for a flange quote for a Fereej Al Soudan villa?", "A short list is enough: the type of flange, nominal pipe size, class, facing, pipe schedule and material for each item. If you are replacing a part, add its outside diameter, bolt circle and number of bolt holes, and a photo; the quote confirms the match."],
 ['Fereej Al Soudan'], ('2', 150), ('F304', 150, 200)),

Q('fereej-al-zaeem', 'Fereej Al Zaeem', 'Al Rayyan Municipality (Zone 52)',
 "Flanges for Fereej Al Zaeem campus, museum and housing work beside Education City: ASME B16.5 weld neck, slip-on and blind flanges, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for campus facility teams, MEP contractors and maintenance firms in Fereej Al Zaeem, the Al Rayyan district that takes in part of Education City.",
 "Fereej Al Zaeem is a 1.8 km² district of Al Rayyan Municipality at an elevation of 32 m. Mathaf: Arab Museum of Modern Art stands in the district, along with sections of Education City. The 2015 census counted it in Zone 52, which had 18,433 residents and also includes Al Shagub, Old Al Rayyan, Lebday and Al Luqta. Bani Hajer borders it to the west, Gharrafat Al Rayyan to the north, Al Shagub to the east, and New Al Rayyan and Al Wajbah to the south.",
 "Campus and museum buildings depend on central plant: chilled-water headers and district cooling connections, heating and humidity control for galleries, laboratory water and fire protection. Those systems use Class 150 and 300 weld neck flanges in A105 on mains, slip-on flanges on branches, F316L on laboratory and treated water, and blinds on future connections. Facility teams often need exact replacements during short shutdowns, so give the size, class, facing, schedule and grade, or the dimensions of the old flange, and the quote confirms each part with its 3.1 certificate.",
 ['Campus central plant maintenance', 'Museum climate-control systems', 'Laboratory water services'],
 ["Do you supply stainless flanges for laboratory water in Fereej Al Zaeem campus buildings?", "Yes. F304L and F316L flanges are made to ASME B16.5 in slip-on, weld neck, socket weld, threaded and blind types, each with an EN 10204 3.1 certificate. Give the size, class, facing and pipe schedule, and the quote confirms each line."],
 ['Fereej Al Zaeem'], ('10', 150), ('F316L', 300, 100)),

Q('gharrafat-al-rayyan', 'Gharrafat Al Rayyan', 'Al Rayyan Municipality (Zone 51)',
 "Flanges for Gharrafat Al Rayyan science park, convention and campus buildings: ASME B16.5 weld neck, slip-on and blind flanges, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for research facility managers, MEP contractors and maintenance teams in Gharrafat Al Rayyan, home to Qatar Science & Technology Park.",
 "Gharrafat Al Rayyan is an 8.0 km² district of Al Rayyan Municipality at an elevation of 29 m. It belongs to Zone 51, which it shares with Al Gharrafa, Izghawa, Bani Hajer, Al Seej, Rawdat Egdaim and Al Themaid, and which had 56,027 residents. Gharrafat comes from the Arabic for to scoop up: the low ground acted as a floodplain where people once collected water. The district holds Qatar Science & Technology Park, the Qatar National Convention Centre, Education City housing and other Qatar Foundation facilities. Its health centre also serves southern Umm Salal and Al Daayen, and the General Directorate of Civil Defence is based here.",
 "Research labs, a convention centre and campus housing run demanding plant: process cooling and chilled water, compressed air, laboratory gases in stainless, and fire protection across large floor areas. Those lines take Class 150 and 300 weld neck flanges in A105 on headers, F304L or F316L on laboratory and clean-water services, socket weld flanges on small-bore gas and air lines, and blinds for capped branches. Each flange carries its heat number on an EN 10204 3.1 certificate, and PMI on stainless can be added. Send the specification and the quote matches it line by line.",
 ['Science park laboratory services', 'Convention centre plant rooms', 'Education City housing maintenance'],
 ["Can you add PMI to stainless flanges for Gharrafat Al Rayyan laboratories?", "Yes. Positive material identification can be carried out on stainless and alloy flanges and recorded with the EN 10204 3.1 certificate, and third-party inspection can be arranged. Ask for it on the enquiry and the quote states the testing included."],
 ['Gharrafat Al Rayyan', 'Al Rayyan'], ('1/2', 300), ('F316L', 150, 200)),

Q('hazm-al-markhiya', 'Hazm Al Markhiya', 'Doha Municipality (Zone 67)',
 "Flanges for Hazm Al Markhiya homes, labs and embassies in Doha: ASME B16.5 slip-on, weld neck, threaded and blind flanges with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for villa contractors, embassy facility teams and maintenance firms in Hazm Al Markhiya, the hillside district of Doha off Al Markhiya Street.",
 "Hazm Al Markhiya is a 4.2 km² district in Zone 67 of Doha with 8,967 residents in 2015. Hazm means a natural hill, and markhiya refers to the markh tree, Leptadenia pyrotechnica. In 2010 the census found 900 housing units and 71 establishments, with 48% of residents male and a literacy rate of 95.8%. The district has the Water Networks Affairs Laboratory and the Al Markhiya Complex on Saihan Street, the Green Qatar Centre and Qatar Green Centre Park on Jery Al Hesan Street, and the embassies of Venezuela and the Central African Republic. University Street, Al Khafji Street and Al Markhiya Street serve it.",
 "Villas, embassies and a water laboratory share the district, and each has different pipework. Villas need Class 150 slip-on and threaded flanges on tanks, booster pumps and irrigation; embassy buildings run chilled-water, standby generator fuel and fire lines with weld neck flanges and blinds; laboratories want F316L stainless on sampling and treated-water lines. Send size, class, facing, schedule and grade for each line, or the dimensions of any part you must replace, and the quote confirms the ASME B16.5 parts and the certificate for each.",
 ['Embassy building maintenance', 'Water laboratory sampling lines', 'Hillside villa irrigation'],
 ["Do you supply flanges for villa irrigation and water tanks in Hazm Al Markhiya?", "Yes. Tank, pump and irrigation connections usually take Class 150 slip-on or threaded flanges in A105, or F316L on drinking water. Give the pipe size and material, or the old flange's outside diameter, bolt circle and holes, and the quote confirms the match."],
 ['Hazm Al Markhiya'], ('1', 300), ('A105', 150, 250)),

Q('izghawa-al-rayyan', 'Izghawa Al Rayyan', 'Al Rayyan Municipality (eastern Izghawa, Zone 51)',
 "Flanges for Izghawa homes, farms and park facilities in Al Rayyan: ASME B16.5 slip-on, weld neck and blind flanges with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for villa contractors, farm owners and maintenance teams in Izghawa, the district split between Al Rayyan and Umm Salal municipalities.",
 "Izghawa is an 11.8 km² district at an elevation of 25 m, divided between Umm Salal Municipality, which holds the western part, and Al Rayyan Municipality, which holds the east. Most of the urban settlement is on the eastern, Al Rayyan side, partly inside a rawda, while the west has farms and Wadi Izghawa Al Gharbi. Izghawa Park opened in 2006 with trees, ornamental plants, a mosque, a children's play area and volleyball and basketball courts, and in April 2018 a second branch of the Center for the Empowerment and Care of Older Persons, serving people over 60, was built in the park. An elevated Izghawa station on the Green Line is under construction in Phase 2A.",
 "Housing on the Al Rayyan side and farms on the Umm Salal side make two kinds of order. Villas need Class 150 slip-on and threaded flanges in A105 for tanks, booster pumps and air-conditioning plant, with F316L on drinking water. Farms and the park run irrigation mains where weld neck and slip-on flanges connect pumps, filters and valves, and blinds seal spare outlets. Tell us the pipe size, schedule and material, and the quote confirms each ASME B16.5 part.",
 ['Rawda villa water systems', 'Farm and park irrigation mains', 'Green Line station-side works'],
 ["Do you deliver to both the Al Rayyan and Umm Salal parts of Izghawa?", "Yes. Flanges come in through Hamad Port or Hamad International Airport, and the last leg is by road to either side of the district. Give the full site address and receiving contact, and the quote confirms the delivery basis."],
 ['Izghawa'], ('5', 150), ('A105', 300, 100)),

Q('khor-al-adaid', 'Khor Al Adaid', 'Al Wakrah Municipality (Zone 98, on the Saudi border)',
 "Flanges for contractors working in remote south-east Qatar around Khor Al Adaid: ASME B16.5 weld neck, slip-on and blind, A105 to duplex F51, 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for contractors and facility operators who work in the far south-east of Qatar, around the Khor Al Adaid inland sea on the Saudi border.",
 "Khor Al Adaid, often called the Inland Sea, is an inlet of the Gulf in south-eastern Qatar on the Saudi border, about 78 km south of Doha. It lies in Zone 98 of Al Wakrah Municipality, an area of 705 km² that recorded just 7 residents in 2015, and it is designated a major tourist destination. The government made it a nature reserve in 2007, and Qatar has proposed it for World Heritage status; it remains on UNESCO's Tentative List. Khor is Arabic for creek, and adaid refers to a group of households once known for ship repair, which pearl-diving vessels visited to have their ships serviced. It once held a small town and was the centre of a long-running territorial dispute between Sheikh Jassim bin Mohammed Al Thani and Sheikh Zayed bin Khalifa Al Nahyan.",
 "Because the reserve is remote and protected, any pipework job here is planned well in advance: water storage and pumping at visitor facilities, desalination and fuel lines at isolated sites, and repairs that must be done right the first time. Seawater and brackish service call for duplex F51 or F316L flanges; fuel and utility lines use A105 weld neck and slip-on flanges in Class 150 or 300; blinds isolate equipment between visits. Order a spare of each critical size, and send the full list in one enquiry so the quote covers everything for a single delivery.",
 ['Remote site water and desalination', 'Visitor facility utilities', 'Seawater-service duplex piping'],
 ["Can you supply flanges for a remote site near Khor Al Adaid?", "Yes. Flanges arrive through Hamad Port or Hamad International Airport and go on by road with your contractor. Send the complete list, including spares, with sizes, classes, facings and grades, so the quote covers the whole job in one consignment."],
 ['Khor Al Adaid'], ('6', 300), ('duplex F51', 150, 100)),

Q('madinat-al-kaaban', 'Madinat Al Kaaban', 'Al Khor and Al Thakhira Municipality (Zone 77)',
 "Flanges for Madinat Al Kaaban farms, houses and village services in northern Qatar: ASME B16.5 slip-on, weld neck, threaded, blind, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for farm owners, village contractors and maintenance teams in Madinat Al Kaaban, the northern Qatar town near the Al Shamal border.",
 "Madinat Al Kaaban is a small town of Al Khor and Al Thakhira Municipality in Zone 77, covering 5.6 km² with 591 residents in 2021, close to the border with Al Shamal. The name comes from the Al-Kaabi tribe, who founded the village and have historically lived here, and by 1976, 50 houses had been built here under the government housing projects of the 1960s and 1970s. To the north-east lies Waab Al Mashrab, a village of about 50 houses with a mosque, a school and farms, likely built around the 1950s and abandoned in 1976 when the government resettled rural Qataris in urban areas; it is now in ruins. A youth centre opened in November 2008. Doha is about 65 km to the south and Madinat ash Shamal about 35 km to the north-west.",
 "Life here revolves around houses, farms and village services, so the pipework is mostly water: wells and storage tanks, irrigation pumps and filters, and the supply lines to homes and the youth centre. Class 150 slip-on and weld neck flanges in A105 connect pumps and valves, threaded flanges suit small farm lines, and F316L handles drinking water or brackish wells. Blind flanges seal spare branches on irrigation headers. Send sizes, pipe material and schedule, or the dimensions of the flange you are replacing, and the quote confirms the ASME B16.5 parts.",
 ['Northern farm irrigation pumps', 'Village water storage and supply', 'Al Khor area house maintenance'],
 ["How do flanges reach Madinat Al Kaaban in the north of Qatar?", "They arrive through Hamad Port or Hamad International Airport and go north by road; Doha is about 65 km away. Give the delivery address or a Doha collection point, and the quote confirms the delivery basis and documents."],
 ['Madinat Al Kaaban'], ('2-1/2', 150), ('A105', 150, 300)),

Q('new-al-hitmi', 'New Al Hitmi', 'Doha Municipality (Zone 37)',
 "Flanges for New Al Hitmi clinics, cultural buildings and homes next to Hamad Medical City: ASME B16.5 weld neck, slip-on and blind, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for hospital facility teams, MEP contractors and maintenance firms in New Al Hitmi, the Doha district beside Hamad Medical City.",
 "New Al Hitmi is a 0.9 km² district in Zone 37 of Doha, named after the Al-Hitmi family, a branch of the Al Bin Ali. Zone 37, which it shares with Fereej Bin Omran and Hamad Medical City, had 26,121 residents. Hamad Medical City lies to the east across Mohammed Bin Thani Street, Al Sadd to the south across Al Rayyan Road, Al Messila to the west across Jassim Bin Hamad Street and Fereej Bin Omran to the north across Al Yarmouk Street. The district holds Al Hitmi Park on Athba Street, the Fahad Bin Jassim Kidney Centre, the National Council for Culture, Arts and Heritage on Al Yamama Street, Nasser Gardens, the Friends of the Environment Centre and Doha Youth Centre.",
 "Medical and cultural buildings keep their plant running around the clock, so maintenance teams plan replacements during short shutdowns. Chilled-water, steam and fire lines use Class 150 and 300 weld neck flanges in A105; dialysis and treated-water systems need F316L stainless with clean bores; small-bore services take socket weld and threaded flanges. Blind flanges isolate equipment while it is changed. Send the specification with size, class, facing, schedule and grade, and the quote matches each line with its EN 10204 3.1 certificate.",
 ['Kidney centre treated-water systems', 'Cultural council building services', 'Hospital-district maintenance teams'],
 ["Do you supply F316L flanges for treated-water systems in New Al Hitmi clinics?", "Yes. F316L slip-on, weld neck, socket weld and blind flanges are made to ASME B16.5 with EN 10204 3.1 certificates, and PMI can be added. Give the size, class, facing and bore schedule, and the quote confirms each part."],
 ['New Al Hitmi'], ('3', 300), ('F316L', 150, 250)),

Q('new-al-mirqab', 'New Al Mirqab', 'Doha Municipality (Zone 39)',
 "Flanges for New Al Mirqab apartments and offices in central Doha, beside Al Sadd: ASME B16.5 slip-on, weld neck and blind flanges, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for building maintenance companies, MEP contractors and landlords in New Al Mirqab, the Doha district that shares Zone 39 with Al Sadd.",
 "New Al Mirqab, also known as Al Mirqab Al Jadeed, is a 0.6 km² district of Doha Municipality, numbered district 39. With Al Sadd and Fereej Al Nasr it makes up Zone 39, home to 23,853 people. It takes its name from the older Al Mirqab district. Mirqab comes from the Arabic muraqabah, meaning watching, after a historic watchtower from which people looked out for incoming ships and kept watch over the sea.",
 "Apartment and office buildings share the same core pipework: rooftop and basement water tanks, booster pumps, chilled-water risers feeding fan-coil units, and wet and dry fire risers. Class 150 slip-on flanges in A105 are the workhorse for pump and tank connections, weld neck flanges suit risers that are pressure tested, and threaded flanges cover small domestic lines. Drinking water should run in F304L or F316L. Blind flanges seal riser ends and spare outlets. Landlords replacing parts in older blocks should measure the outside diameter, bolt circle and bolt holes of the old flange; the quote then confirms the ASME B16.5 size and class, or flags a non-standard part.",
 ['Apartment block riser maintenance', 'Office tower fire risers', 'Zone 39 landlords and caretakers'],
 ["What do I need to send to replace a flange in a New Al Mirqab building?", "Measure the outside diameter, bolt circle diameter, number and size of bolt holes and the face type, and say what pipe it is welded or screwed to. A photo helps. The quote confirms the matching ASME B16.5 size and class."],
 ['New Al Mirqab'], ('4', 300), ('A105', 300, 150)),

Q('new-al-rayyan', 'New Al Rayyan', 'Al Rayyan Municipality (Zone 53)',
 "Flanges for New Al Rayyan villas, equestrian facilities and parks in Al Rayyan city: ASME B16.5 slip-on, weld neck and blind flanges, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for villa contractors, stable and arena maintenance teams and landscapers in New Al Rayyan, the southern half of Al Rayyan city.",
 "New Al Rayyan is the southern part of Al Rayyan, Qatar's second-largest city, and forms district 65 in Zone 53, which it shares with Al Wajbah and Muaither; the zone had 77,875 residents. While Old Al Rayyan grew from traditional villages, New Al Rayyan was laid out with large villas for members of the ruling family. It holds the stables and outdoor arena of the Qatar Equestrian Federation, founded in 1975, with seating for 1,500 spectators and the country's main horse-racing venue. New Al Rayyan Park opened in 2004 on Al Atouriya Street, covering 8,827 m² with a children's play area, a cafeteria and date palms.",
 "Large villa plots, stables and parks all run on water. Villas need Class 150 slip-on and weld neck flanges in A105 for tanks, booster pumps and air-conditioning plant, with F316L on drinking water. Stables and arenas add wash-down, irrigation and fire lines, and parks need pump and valve flanges on irrigation mains. Blind flanges seal outlets kept for later extensions. Send the pipe size, schedule and material, or measure the flange being replaced, and the quote confirms the ASME B16.5 size, class and facing.",
 ['Equestrian stable and arena services', 'Large villa plant rooms', 'Al Atouriya Street park irrigation'],
 ["Do you supply flanges for villa and stable water systems in New Al Rayyan?", "Yes. Tank, pump, irrigation and wash-down lines usually take Class 150 slip-on, weld neck or threaded flanges in A105, with F316L for drinking water. Send the sizes and pipe material, and the quote confirms the parts and certificates."],
 ['Al Rayyan (city)', 'Al Rayyan'], ('6', 300), ('F316L', 300, 50)),

Q('new-fereej-al-ghanim', 'New Fereej Al Ghanim', 'Al Rayyan Municipality (Zone 55)',
 "Flanges for New Fereej Al Ghanim homes and Gold Line works in Al Rayyan: ASME B16.5 slip-on, weld neck and blind flanges with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for building contractors, plumbers and maintenance teams in New Fereej Al Ghanim, the Al Rayyan district between Al Aziziya and Fereej Al Murra.",
 "New Fereej Al Ghanim, also called Fereej Al Ghanim Al Jadeed, is a 0.6 km² district of Al Rayyan Municipality at an elevation of 26 m. The 2015 census listed it in Zone 55, which had 283,675 residents and also covers Bu Sidra, Al Aziziya, Al Waab, Fereej Al Soudan, Muaither, Al Mearad, Fereej Al Manaseer, Fereej Al Murra and Al Sailiya. Al Aziziya borders it to the north and east and Fereej Al Murra to the west. An elevated New Al Ghanim station on the Gold Line of the Doha Metro is under construction, launched in Phase 2C.",
 "Building and civil work in a district this size is mostly maintenance and small projects: house water tanks and pumps, apartment chilled-water plant, fire lines and the utility diversions that come with new rail works. Class 150 slip-on flanges in A105 suit pump and tank connections, weld neck flanges suit buried or pressure-tested lines, threaded flanges cover small domestic pipework and F316L stainless serves drinking water. Blind flanges cap lines between work stages. Send a list with size, class, facing, schedule and grade, and the quote covers each item with its certificate.",
 ['Rail-side utility diversions', 'House tank and pump replacements', 'Al Aziziya border apartment plant'],
 ["Can you supply flanges for utility diversions near the New Al Ghanim station works?", "Yes. Diversion work usually needs Class 150 weld neck and slip-on flanges in A105, plus blinds to cap lines between stages. Give the sizes, pipe schedule and facing, and the quote confirms each item with its 3.1 certificate."],
 ['New Fereej Al Ghanim'], ('8', 300), ('A105', 150, 50)),

Q('new-fereej-al-khulaifat', 'New Fereej Al Khulaifat', 'Al Rayyan Municipality (Zone 56)',
 "Flanges for New Fereej Al Khulaifat homes and building services in Al Rayyan Zone 56: ASME B16.5 slip-on, weld neck and blind, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for villa contractors, MEP firms and maintenance teams in New Fereej Al Khulaifat, one of the districts of Zone 56 in Al Rayyan Municipality.",
 "New Fereej Al Khulaifat is listed as a district of Al Rayyan Municipality in Zone 56, together with Fereej Al Asiri, Bu Samra, Al Mamoura, Abu Hamour, Mesaimeer and Ain Khaled. That zone covers 61.1 km² and had 128,928 residents at the 2015 census. Al Rayyan Municipality as a whole spans about 2,450 km² and had 605,712 residents in 2015, with 199 schools and 26 health care facilities counted in that census.",
 "Most flange orders from homes and small buildings in Zone 56 come from building services: water tanks and booster pumps, chilled-water air-conditioning plant, fire hydrant and sprinkler lines, and garden irrigation. Class 150 slip-on and weld neck flanges in A105 cover the bulk of it; threaded flanges suit small-bore domestic lines; F304L or F316L stainless is the right choice for drinking water. Blind flanges seal spare outlets in plant rooms and riser ends. When you replace an existing flange, measure its outside diameter, bolt circle and number of bolt holes, and the quote will confirm the matching ASME B16.5 size and class. A photo of the old part helps.",
 ['Zone 56 villa maintenance', 'Plant-room fire and sprinkler lines', 'Garden and courtyard irrigation'],
 ["Which flange types do New Fereej Al Khulaifat villas usually need?", "Mostly Class 150 slip-on and threaded flanges in A105 for tanks, pumps and irrigation, F316L on drinking water, and blind flanges for spare outlets. Weld neck flanges suit fire mains that are pressure tested. List sizes and facing, and the quote confirms each item."],
 ['Al Rayyan'], ('10', 300), ('F304', 300, 50)),

Q('old-al-ghanim', 'Old Al Ghanim', 'Doha Municipality (Zones 6 and 16)',
 "Flanges for Old Al Ghanim shops, offices and rebuilt blocks in downtown Doha: ASME B16.5 slip-on, weld neck, threaded and blind, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for contractors, shop owners and building managers in Old Al Ghanim, part of the historic downtown of Doha.",
 "Old Al Ghanim is a 0.7 km² district of Doha, across Zones 6 and 16, with 17,692 residents at the 2010 census, and part of the city's historic downtown. It is named after the Al Ghanim branch of the Al Bin Ali and grew up in the early 1950s as oil and gas revenue arrived. Many local businesses were moved to other parts of Doha by the Ministry of Municipality and Environment so that large-scale reconstruction and Doha Metro works could go ahead. Al Ghanim Central Bus Station is here, and Bayt Al Zaman, an early-1950s family home with decorated façades, was where women once bought textiles instead of going to Souq Waqif.",
 "Rebuilding an old downtown means new services in new blocks alongside repairs in buildings that stayed: chilled-water and fire mains for the new developments, and replacement pump, tank and drainage flanges in older shops and flats. New-build work uses Class 150 and 300 weld neck flanges in A105 with blinds on future connections; repairs lean on slip-on and threaded flanges, often in sizes that must match what is already there. Send the dimensions of the old part with any replacement, and the quote confirms the ASME B16.5 match or flags a non-standard piece.",
 ['Downtown redevelopment MEP', 'Older shop and flat repairs', 'Bus station area building services'],
 ["Can you match old flanges in Old Al Ghanim buildings?", "Often, yes. Many older flanges still follow ASME B16.5 dimensions. Send the outside diameter, bolt circle, number and size of bolt holes and the thickness; the quote confirms the standard size that fits, or tells you that the part is non-standard."],
 ['Old Al Ghanim'], ('12', 150), ('A105', 300, 200)),

Q('old-al-hitmi', 'Old Al Hitmi', 'Doha Municipality (Zone 17)',
 "Flanges for Old Al Hitmi buildings and high-rises in central Doha: ASME B16.5 slip-on, weld neck, threaded and blind flanges with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for building owners, plumbers and MEP contractors in Old Al Hitmi, a small central Doha district next to Al Rufaa.",
 "Old Al Hitmi is a 0.05 km² district in Zone 17 of Doha, which it shares with Al Rufaa; the zone had 6,028 residents. The Al Bin Ali tribe settled the area in the early 1900s, the Al Hitmi family arrived in the 1930s and the district took their name in the 1940s. Years of neglect left most of the older buildings in varying states of disrepair, while oil income in the 1970s and 1980s brought modern high-rise buildings. Roads are cluttered, sidewalks are few and parking is scarce.",
 "That mix sets the work. Older buildings need replacement flanges for corroded water, drainage and pump connections, often small bore and threaded, while the high-rises run chilled-water risers, booster pump sets and fire lines with Class 150 and 300 weld neck and slip-on flanges in A105. With tight streets and little parking, it helps to group everything for one building in a single order and give a receiving contact. F316L is the choice for drinking water. Send sizes, facing and material, and the quote confirms each ASME B16.5 part.",
 ['High-rise booster pump sets', 'Older building pipe repairs', 'Al Rufaa and Al Hitmi caretakers'],
 ["Can you deliver flanges to a building on Old Al Hitmi's narrow streets?", "Delivery goes to the address you give, through Hamad Port or Hamad International Airport and then by road. With little parking nearby, name a receiving contact and a delivery window, and the quote confirms the delivery basis."],
 ['Old Al Hitmi'], ('1-1/2', 300), ('F316', 300, 100)),

Q('old-al-rayyan', 'Old Al Rayyan', 'Al Rayyan Municipality (Zone 52)',
 "Flanges for Old Al Rayyan homes, public buildings and maintenance work in Al Rayyan city: ASME B16.5 slip-on, weld neck and blind flanges, 3.1 MTC.",
 "Remax Forge forges flanges in Mumbai for contractors, public-building maintenance teams and villa owners in Old Al Rayyan, the northern half of Al Rayyan city.",
 "Old Al Rayyan is the northern part of Al Rayyan, Qatar's second-largest city, and forms district 61 in Zone 52. It grew from traditional villages and today holds the municipal headquarters, the Al Rayyan Security Department and the Al Rayyan Pediatric Emergency Center, while the Al Rayyan Public Library was inaugurated on 4 October 1982 by the Minister of Education. The city's name comes from the Arabic ray, irrigation, because its low ground acted as a floodplain. Al Rayyan joined the UNESCO Global Network of Learning Cities in 2022, and Education City Stadium, a 2022 World Cup venue with 40,000 seats and solar panels on its roof, opened on 15 June 2020.",
 "Public buildings, clinics and homes give a steady flow of maintenance: chilled-water and fire mains in public buildings, treated-water lines in clinics, and tanks, pumps and irrigation at villas. Class 150 and 300 weld neck flanges in A105 serve the larger mains, slip-on and threaded flanges cover pump and domestic connections, and F316L handles medical and drinking water. Blind flanges isolate plant during repairs. Send the specification or list with size, class, facing and grade, and the quote confirms each part with its certificate.",
 ['Municipal building maintenance', 'Clinic treated-water lines', 'Traditional-quarter house repairs'],
 ["Do you supply flanges for public building maintenance in Old Al Rayyan?", "Yes. Send the approved material list or a schedule with size, class, facing, pipe schedule and grade. The quote follows it line by line, names the certificate for each flange and can include third-party inspection if the contract requires it."],
 ['Al Rayyan (city)', 'Al Rayyan'], ('2', 600), ('F304', 150, 250)),

Q('rawdat-al-hamama', 'Rawdat Al Hamama', 'Al Daayen Municipality (Zone 70)',
 "Flanges for the Rawdat Al Hamama housing subdivision, farms and villas north of Doha: ASME B16.5 slip-on, weld neck and blind, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for housing contractors, farm owners and villa maintenance teams in Rawdat Al Hamama, the Al Daayen village about 10 km north of Doha.",
 "Rawdat Al Hamama is a village of Al Daayen Municipality in Zone 70, covering 15.3 km² between the Al Khor Expressway and Al Shamal Road, about 3 km north of Al Kheesa and 10 km north of Doha. Rawdat means a depression and hamama a dove. The area has long been used for farming and grazing; in 1908 Lorimer described Al Hamāma as a Bedouin camping ground with a masonry well yielding brackish water at 2 fathoms. Today the government is building a housing subdivision here with a target capacity of 30,000 residents, and infrastructure works in 2017 improved its road system of roughly 19.5 km.",
 "A subdivision for 30,000 people needs a lot of building services in a short time: house water tanks and booster pumps, irrigation for gardens and public spaces, and fire and chilled-water lines in schools and community buildings. Contractors usually standardise on Class 150 slip-on and weld neck flanges in A105, threaded flanges on small pump connections and F316L for drinking water, with blinds left on branches for later phases. Farms around the village add pump and filter flanges on irrigation mains. Send a schedule by house type or phase, and the quote groups the lines to match.",
 ['Housing subdivision contractors', 'Al Khor Expressway farm irrigation', 'Phase-by-phase MEP supply'],
 ["Can you quote flanges for a Rawdat Al Hamama housing contract by phase?", "Yes. Send the schedule split by phase or house type, with size, class, facing, schedule and grade for each line. The quote groups the items the same way, so each phase can be ordered and certified separately."],
 ['Rawdat Al Hamama'], ('3', 600), ('A105', 600, 50)),

Q('rawdat-al-khail', 'Rawdat Al Khail', 'Doha Municipality (Zone 24)',
 "Flanges for Rawdat Al Khail mixed-use buildings along C Ring Road and Salwa Road: ASME B16.5 weld neck, slip-on and blind flanges, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for developers, MEP contractors and facility managers in Rawdat Al Khail, the Doha district also known as Al Muntazah.",
 "Rawdat Al Khail, also known as Al Muntazah, is a 1.7 km² district in Zone 24 of Doha with 17,219 residents, lying just outside the downtown boundary. B Ring Road, C Ring Road, Salwa Road and Rawdat Al Khail Street serve it, and the district master plan steers mixed-use development along C Ring Road and Salwa Road. An underground Al Muntazah station is under construction in Phase 2B of the Doha Metro. In early 1888, during the Qatari and Abu Dhabi war, about 250 Bedouin raiders from Abu Dhabi attacked Doha, then called Al Bidda, and Sheikh Joaan, a son of Jassim bin Mohammed Al Thani, was killed making a last stand against them at Rawdat Al Khail; Jassim's campaign the next year culminated in the Battle of Khannour. In June 1969 the first stage of the national housing programme was completed here: 86 homes with roads, electricity and water.",
 "Mixed-use blocks combine shops, offices and flats over shared plant: chilled-water risers, booster pumps, fire mains and sprinklers, and kitchen and drainage services at street level. Those systems run mainly on Class 150 and 300 weld neck and slip-on flanges in A105, with threaded flanges on small lines, F316L on drinking water and blinds on riser ends kept for later tenants. Contractors working floor by floor can list items per level; send size, class, facing, schedule and grade, and the quote matches the schedule.",
 ['Mixed-use block MEP contractors', 'Salwa Road commercial buildings', 'C Ring Road facility managers'],
 ["Can you supply flanges for a mixed-use building on Salwa Road in Rawdat Al Khail?", "Yes. Send the MEP flange schedule, by floor or system if that helps, with size, class, facing, schedule and grade. The quote returns one line per item with its certificate, and blinds for future tenant connections can be added."],
 ['Rawdat Al Khail'], ('14', 150), ('A105', 150, 100)),

Q('wadi-al-banat', 'Wadi Al Banat', 'Al Daayen area (Doha census district, Zone 69)',
 "Flanges for Wadi Al Banat workshops, campus buildings and villas near the Umm Salal border: ASME B16.5 slip-on, weld neck and blind, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for contractors, campus facility teams and maintenance firms in Wadi Al Banat, the district where Doha, Al Daayen and Umm Salal meet.",
 "Wadi Al Banat lies physically within Al Daayen but is counted as a census district of Doha, in Zone 69, covering 9.7 km² near the borders with Doha and Umm Salal municipalities. Its name means valley of the girls, after a valley that was a popular place for young girls to play. A vehicle inspection centre opened here in December 2014 on a 7,500 m² site with a security office, parking and a customer lounge, and the Doha Institute for Graduate Studies stands on Al Tarfa Street.",
 "Inspection halls, a graduate campus and the homes around them each need their own pipework: compressed air and wash-down lines in vehicle halls, chilled water, fire protection and laboratory water on campus, and tanks, pumps and irrigation in villas. Compressed air lines take socket weld and threaded flanges in A105, often Class 300; campus mains use Class 150 weld neck flanges with blinds on spare branches; drinking and laboratory water calls for F316L. Send a list with size, class, facing and grade for each line, and the quote confirms the ASME B16.5 parts and certificates.",
 ['Vehicle inspection hall services', 'Graduate campus plant rooms', 'Al Tarfa Street villa maintenance'],
 ["Do you supply socket weld flanges for compressed air lines in Wadi Al Banat workshops?", "Yes. Socket weld and threaded flanges from NPS 1/2 to 2 are made to ASME B16.5 in A105 or stainless. Give the size, class and pipe schedule, and the quote confirms each item with its EN 10204 3.1 certificate."],
 ['Wadi Al Banat'], ('3/4', 300), ('A105', 300, 250)),

Q('wadi-al-sail', 'Wadi Al Sail', 'Doha Municipality (Zones 12 and 20)',
 "Flanges for Wadi Al Sail broadcast, government and hospital buildings in Doha: ASME B16.5 weld neck, slip-on and blind flanges with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for government facility teams, MEP contractors and maintenance firms in Wadi Al Sail, the central Doha district built in a wadi.",
 "Wadi Al Sail is a 2.2 km² district of Doha across Zones 12 and 20, and as its name suggests, the original settlement was built in a wadi. The 2010 census counted only 88 housing units, 17 establishments and 547 residents, 31% of them male, with a literacy rate of 100%. It is home to several large institutions: the national radio and television complex on Khalifa Street, with about 70,000 m² of landscaping and 56,000 m² of paved area, a hospital on Ahmed bin Ali Street, the Ministry of Interior on Al Thumama Street, and a Civil Defence Center completed in 2012 on a 40,425 m² site, with five traditional-style buildings, a fire station, offices and a drill area. Fereej Bin Omran and Fereej Kulaib are neighbours.",
 "Broadcasting, government and emergency-service buildings cannot afford long outages, so their maintenance teams plan around short shutdowns and want exact replacements. Chilled-water and fire mains use Class 150 and 300 weld neck flanges in A105; standby generator fuel lines and fire-station pump sets take weld neck and blind flanges; treated and drinking water use F316L. Each flange carries its heat number on an EN 10204 3.1 certificate, with third-party inspection on request. Send the specification and existing dimensions, and the quote matches each line.",
 ['Broadcast complex plant rooms', 'Civil defence fire-station pump sets', 'Ministry building maintenance'],
 ["Can you supply flanges with third-party inspection for Wadi Al Sail government buildings?", "Yes. Third-party inspection and EN 10204 3.2 certification can be arranged on request, alongside the standard 3.1 certificate. Name the inspection agency or the contract requirement on the enquiry, and the quote states the inspection included."],
 ['Wadi Al Sail'], ('16', 150), ('A105', 150, 200)),

Q('wadi-al-wasaah', 'Wadi Al Wasaah', 'Al Daayen Municipality (Zone 70)',
 "Flanges for Wadi Al Wasaah farms, villas and water lines in Al Daayen: ASME B16.5 slip-on, weld neck, threaded and blind flanges with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for farm owners, villa contractors and water installers in Wadi Al Wasaah, the Al Daayen village between Umm Salal and Rawdat Al Hamama.",
 "Wadi Al Wasaah is a village of Al Daayen Municipality in Zone 70, covering 3.6 km². Umm Salal Municipality borders it to the west, Rawdat Al Hamama to the east and Al Sakhama to the north. Wadi is the Arabic word for a dry river valley and wasaah means wide: the village is named after the broad wadi that crosses the area, running from Umm Salal to Al Khubaiba.",
 "Village pipework here mostly serves water: wells and storage tanks, irrigation pumps and filters, greenhouse and livestock supply, and the domestic lines of the villas. Class 150 slip-on flanges in A105 join pumps, valves and filters on irrigation mains; weld neck flanges suit longer buried runs; threaded flanges cover small farm and garden lines; F316L stainless suits drinking water and brackish wells. Blind flanges seal outlets kept for future plots. Send the pipe material, size and schedule, or measure the old flange's outside diameter, bolt circle and holes, and the quote confirms the ASME B16.5 parts. One enquiry can cover several farms.",
 ['Wadi-floor farm irrigation', 'Greenhouse and livestock water', 'Al Daayen village villas'],
 ["Which flanges suit farm irrigation pumps in Wadi Al Wasaah?", "Pump and valve connections on irrigation mains usually take Class 150 slip-on or weld neck flanges in A105, with blinds on spare outlets and F316L where well water is brackish. Give the pump outlet size, pipe material and schedule, and the quote confirms each item."],
 ['Wadi Al Wasaah'], ('4', 150), ('F316L', 150, 300)),
])

# Generated FAQs must not repeat one already on the site (other pages) or within this batch.
NPS = ['1/2', '3/4', '1', '1-1/4', '1-1/2', '2', '2-1/2', '3', '4', '5', '6', '8', '10', '12', '14', '16', '18', '20', '24']
TS = [50, 100, 150, 200, 250, 300]
CLS = (150, 300, 600, 900, 1500, 2500)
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
BAN = re.compile(r'aramco|bapco|\bPDO\b|galvanis|galvaniz|paint|coating|\bMOQ\b|minimum order|no minimum|price|₹|\$|transit|ex-stock|24.48 h|API 6A|NORSOK|\bPED\b|ADNOC|orifice|puddle|EN 1092|45\+|\{P\}|\bKOC\b|\bKNPC\b|\bKPC\b|kuwait oil company|petroleum company|spectacle|stud bolt|pertamina|petronas|pemex|\bNNPC\b|petrovietnam|sasol|shell|exxon|s-oil|hyundai|dangote|cemex|unilever|airbus|samsung|\bLG\b'
                 r'|qatarenergy|qatargas|qapco|woqod|qatar fuel|mowasalat|jazeera|lulu|meera|midmac|llewelyn|new world centre|doha clinic|al ahli hospital|qatar radio|qatar media|oppenheimer|bear stearns|google|nabisco|citgo|conoco|oneok|northrop|bollinger|folger|chevron|valero|motiva|boeing|tüpraş|tupras|petkim|\bford\b|toyota|honda|pirelli|goodyear|\bdow\b|basf|\bkoch\b|cheniere|occidental|marathon|phillips|westinghouse|alcoa|\bppg\b|u\.?s\.? steel|honeywell|caterpillar|lockheed|general motors|mitsubishi|bridgestone|orpic|\bOQ\b|arab engineering bureau'
                 r'|flat face|hydrotest|series [ab]\b|\bNPT\b|\bMSS\b|AWWA|B16\.36|packing list|nuclear-grade', re.I)
assert len(B) == 40, len(B)
gen = [b['faq'][i][1] for b in B.values() for i in (1, 2)]
assert len(gen) == len(set(gen)), 'repeated generated FAQ'
ind_used = {}
for k, e in D.items():
    if k not in B:
        for x in e.get('local', {}).get('industries', []): ind_used[x] = ind_used.get(x, 0) + 1
allind = [x for b in B.values() for x in b['ind']]
assert len(allind) == len(set(allind)), 'industry repeated in batch'
for k, b in B.items():
    assert len(b['mt']) <= 60 and len(b['md']) <= 155, (k, len(b['mt']), len(b['md']))
    txt = ' '.join([b['md'], b['intro'], *b['p'], *b['ind'], *[x for f in b['faq'] for x in f], b['port'] or ''])
    assert not BAN.search(txt), (k, BAN.search(txt).group())
    assert all(ind_used.get(x, 0) < 3 for x in b['ind']), (k, [x for x in b['ind'] if ind_used.get(x, 0) >= 3])
json.dump(B, open(os.path.join(H, 'd15.json'), 'w'), ensure_ascii=False, indent=1)
print(len(B))
