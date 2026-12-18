# Day 12: remaining 41 town pages in 12 countries. Facts: English Wikipedia articles fetched 2026-12-18 (titles in "src").
# Flange data: flangeTools.js (ASME B16.5), read through node so the numbers match the site's tools.
# Each entry names its own port from the town article; no straight-line distances are computed.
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





def E(key, city, ctry, region, md, intro, p1, p2, ind, faq, src, d, r, port):
    mt = f'Flange Supplier in {city}, {ctry} | Remax Forge'
    if len(mt) > 60: mt = f'Flange Supplier in {city}, {ctry}'
    return key, dict(h1=mt.split(' | ')[0], mt=mt, md=md, intro=intro, region=region, p=[p1, p2], ind=ind,
                     faq=[faq, dim(*d), rate(*r)], src=src, ll=None, pk=None, port=port)


B = dict([
# ---------------- Germany ----------------
E('germany/bremen', 'Bremen', 'Germany', 'Free Hanseatic City of Bremen (city-state)',
 "Forged flanges for Bremen's aerospace, automotive and port engineering: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for engineering contractors, plant operators and stockists in Bremen, delivered through the Weser ports.",
 "Bremen is the largest city on the Weser, roughly 60 km upstream from where the river meets the North Sea, and together with Bremerhaven it forms a city-state entirely surrounded by Lower Saxony. Its population stood at 588,413 at the end of 2025, making it Germany's 11th-largest city. The ports of Bremen and Bremerhaven together rank as the country's second-largest port after Hamburg. Aircraft wing equipment, high-lift systems and fuselage sections are built at a large aerospace site, a car plant operates in the city, and Norddeutscher Lloyd, the shipping line, was founded here in 1857.",
 "Aerospace and vehicle factories run compressed-air rings, process-cooling circuits, utility mains and test rigs, all with tight documentation. Those buyers usually ask for A105 or F316L weld neck and socket weld flanges in Class 150 and 300, each with a 3.1 inspection certificate traceable to the heat. Port engineering firms along the Weser want heavier Class 600 pieces for hydraulic power units and bunker lines. If your drawings come from German engineering offices in metric sizes, state the matching NPS and schedule so the bore lines up with the pipe you will actually weld.",
 ['Aerospace manufacturing', 'Automotive assembly', 'Port and shipping engineering'],
 ["Can you ship to Bremen rather than Hamburg?", "Yes. Bremen and Bremerhaven together form Germany's second-largest port, so Bremen consignments can be routed there directly. Name the port of discharge and the Incoterm on your enquiry; the quote confirms the routing."],
 ['Bremen'], ('6', 300), ('F316L', 150, 100),
 'Ports of Bremen and Bremerhaven on the Weser (sea freight); Bremen Airport for air cargo'),

E('germany/hamburg', 'Hamburg', 'Germany', 'Free and Hanseatic City of Hamburg (city-state)',
 "Flanges for Hamburg's shipyards, metal refining and aviation maintenance: ASME B16.5 weld neck, blind and slip-on flanges with 3.1 MTC. Ask for a quote.",
 "Remax Forge supplies forged flanges to shipyards, plant engineers and pipe traders in Hamburg, shipped by sea into Germany's largest port.",
 "Hamburg is both a city and one of Germany's 16 states, the second-largest city in the country with 1,973,896 residents at the end of 2024, bordered by Schleswig-Holstein and Lower Saxony. It sits on the Elbe, and its deep-sea container port is Germany's largest and the third-largest in Europe after Rotterdam and Antwerp. The economy produced €168.3 billion in 2025. Large employers include an aircraft manufacturer, a shipyard, a copper refiner, an aviation maintenance company and consumer goods makers, and the city is crossed by about 2,500 bridges.",
 "Shipyard and marine customers need flanges that suit both the yard's piping class and the vessel's classification society, so send the rule set with the enquiry. Typical orders cover seawater cooling, ballast and fuel transfer, mostly A105 or stainless F316L in Class 150 to 600, with blinds for hydrotesting. Metal refining and smelting plants use heavier weld necks on acid and steam service, where the material grade matters more than the size. Aviation maintenance hangars ask for small stainless socket weld flanges on hydraulic and fuel test benches. Group mixed packages by vessel hull number or plant unit to keep certificates clear.",
 ['Shipbuilding and ship repair', 'Copper and metal refining', 'Aviation maintenance'],
 ["Do you supply flanges for ships built in Hamburg yards?", "Yes. Give the classification society and the piping class; the quote lists each flange's standard, class, facing and grade, and every piece ships with a 3.1 certificate the surveyor can check."],
 ['Hamburg'], ('12', 150), ('A105', 600, 200),
 'Port of Hamburg on the Elbe (sea freight); Hamburg Airport for air cargo'),

E('germany/mannheim', 'Mannheim', 'Germany', 'Baden-Württemberg (Karlsruhe region)',
 "Flanges for Mannheim's chemical, energy and engineering plants: weld neck, blind and slip-on flanges to ASME B16.5, 3.1 MTC. Request a written quote.",
 "Remax Forge forges flanges in Mumbai for plant engineers and contractors in Mannheim, where the Rhine and the Neckar meet.",
 "Mannheim is Baden-Württemberg's second-largest city after Stuttgart, with 319,536 residents at the end of 2025, built in 1607 on a grid plan at the confluence of the Rhine and the Neckar. Its harbour is described as Germany's largest inland port, and the city holds the country's second-largest marshalling yard. Pharmaceutical, power-engineering, electronics and consumer-goods groups run factories or headquarters here. A coal-fired power station has operated in the city since 1922, and a large chemical producer founded in Mannheim runs its main works across the Rhine in Ludwigshafen. Karl Benz drove the first automobile here in 1886.",
 "Pharmaceutical and chemical buyers in the Rhine-Neckar area care about wetted materials and surface finish, so F316L weld necks with smooth bores are common, with A105 reserved for utilities. Power station overhauls need high-temperature Class 600 and 900 flanges, sometimes with ring-joint facings on steam lines. Barge delivery up the Rhine is an option for bulky consignments landed at a North Sea port; say whether you want the goods trans-shipped to the inland harbour or trucked from the coast, and the quote sets the delivery basis.",
 ['Pharmaceutical and chemical production', 'Power generation', 'Electrical and process engineering'],
 ["Can flanges reach Mannheim's inland port by barge?", "That can be arranged. Sea freight lands at a North Sea port and continues up the Rhine to Mannheim's harbour, or by road; state your preference and the quote confirms the delivery basis."],
 ['Mannheim'], ('8', 600), ('F316', 300, 200),
 "A North Sea port, then barge up the Rhine to Mannheim's inland harbour or road delivery (sea freight); Frankfurt Airport for air cargo"),

E('germany/duisburg', 'Duisburg', 'Germany', 'North Rhine-Westphalia (Ruhr area)',
 "Flanges for Duisburg's steel, chemical and logistics sites: ASME B16.5 weld neck, slip-on and blind flanges with 3.1 MTC. Get a quote for your line list.",
 "Remax Forge supplies forged flanges to steelworks contractors, chemical plants and distributors in Duisburg, at the heart of the Ruhr.",
 "Duisburg is an independent city in North Rhine-Westphalia with 500,810 residents at the end of 2025, sitting where the Ruhr flows into the Rhine. Its port is called Europe's largest inland port and is officially treated as a seaport because seagoing vessels call there: 21 docks, 40 km of wharf, more than 20,000 ship calls and over 40 million tonnes of goods a year. The city is a hub for steel, chemicals and logistics, and it is the western terminus of a freight railway that runs from Chongqing in China. It was first mentioned in 883 as Diusburh.",
 "Steelworks maintenance means blast-furnace cooling water, oxygen, nitrogen and fuel-gas lines, so buyers ask for Class 150 to 600 weld necks in A105, F304L and F316L, often in large diameters. Oxygen service needs cleaning and handling agreed before forging; say so on the enquiry. Chemical customers in the Ruhr add duplex grades for chloride duty. Distributors at the inland port prefer mixed pallets of standard sizes to replenish shelves, with each heat number printed on the packing list. Ask for each plant's lots to be labelled separately if you resell, and the quote confirms the marking.",
 ['Steel production', 'Chemical plants', 'Inland port logistics'],
 ["Can you deliver flanges to Duisburg's port?", "Yes. Seagoing vessels call at Duisburg's port, or cargo can be trans-shipped from a North Sea port by barge or rail. Tell us your preferred route; the quote confirms it."],
 ['Duisburg'], ('16', 150), ('A105', 300, 250),
 'Port of Duisburg on the Rhine (seagoing vessels and barges, or via a North Sea port); Düsseldorf Airport for air cargo'),

E('germany/cologne', 'Cologne', 'Germany', 'North Rhine-Westphalia (Rhineland)',
 "Flanges for Cologne's chemical, automotive and engine plants: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Ask for a quote.",
 "Remax Forge forges flanges in Mumbai for chemical, automotive and building-services buyers in Cologne, on the Rhine.",
 "Cologne, Köln in German, is a Rhineland city of 1,025,523 residents at the end of 2025, part of the Rhine-Ruhr metropolitan region in North Rhine-Westphalia. The article names chemicals and automobiles as its main industries, and vehicle and engine manufacturing grew strong during industrialisation. The German Aerospace Centre and the European Astronaut Centre are based here, the national airline has its corporate headquarters in the city, and a major trade-fair ground hosts international exhibitions. Its Gothic cathedral was the tallest building in the world from 1880 to 1890, and Eau de Cologne has been made here since 1709.",
 "Chemical parks along the Rhine order stainless F316L and duplex weld necks for reactor feeds, solvent transfer and cooling water, with blinds for maintenance isolation. Car and engine plants run compressed air, coolant and test-cell fuel systems where Class 150 and 300 slip-ons and socket welds dominate. Aerospace research facilities ask for small-bore stainless flanges on vacuum and cryogenic test rigs, where traceability matters more than quantity. Mention the test pressure and any cleanliness requirement so we can confirm feasibility before quoting.",
 ['Chemical parks', 'Automotive and engine plants', 'Aerospace research'],
 ["Which flange grades do Cologne chemical plants usually ask for?", "Mostly F316L and duplex weld necks on process lines, and A105 on utilities. Send the fluid list with temperatures; we check each grade against its ASME B16.5 rating before quoting."],
 ['Cologne'], ('3', 300), ('duplex F51', 300, 100),
 'A North Sea port, then barge up the Rhine or road delivery (sea freight); Cologne Bonn Airport for air cargo'),

E('germany/frankfurt', 'Frankfurt', 'Germany', 'Hesse (on the Main)',
 "Flanges for Frankfurt's data centres, transport hubs and industry: ASME B16.5 weld neck, slip-on and blind flanges with 3.1 MTC. Request a quote.",
 "Remax Forge supplies forged flanges to building-services contractors, data centre builders and engineers in Frankfurt, on the Main.",
 "Frankfurt sits on the Main river in Hesse. It was first mentioned in a document from 794 and became an imperial city in 1372. Its airport is described as the busiest in Germany and its central station as the country's second-busiest railway station. DE-CIX, the internet exchange based here, is described as the largest in the world. The article lists automotive, technology and research, consulting and media among the city's sectors.",
 "Data halls and the exchange's colocation buildings run large chilled-water and condenser loops, so builders here order Class 150 A105 weld neck and blind flanges from 6 to 24 inch, with stainless on treated water. Airport and rail infrastructure adds fuel hydrant, firewater and heating mains with strict inspection records. Office towers need risers with flanged pump connections and isolation valves at every plant floor. Send the mechanical schedule with sizes and pressures; the quote follows it line by line.",
 ['Data centres', 'Airport and rail infrastructure', 'Commercial building services'],
 ["Do you supply flanges for data centre cooling in Frankfurt?", "Yes. Chilled-water and condenser loops mostly use Class 150 weld neck and blind flanges. Send the pipe sizes and design pressure; the quote lists each piece with its standard and grade."],
 ['Frankfurt'], ('24', 150), ('A105', 150, 100),
 'A North Sea port, then road or rail delivery (sea freight); Frankfurt Airport for air cargo'),

# ---------------- Mexico ----------------
E('mexico/veracruz', 'Veracruz', 'Mexico', 'Veracruz state (Sotavento region)',
 "Flanges for Veracruz port, energy and industrial work: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a written quote.",
 "Remax Forge forges flanges in Mumbai for contractors, port operators and industrial buyers in Veracruz, on the Gulf of Mexico.",
 "Veracruz lies on the Gulf of Mexico about 90 km southeast of the state capital Xalapa, with 537,952 people in the city at the 2020 census. Hernán Cortés founded it on 22 April 1519. Its port is described as Mexico's oldest, largest and historically most significant, the main gateway for most of the country's imports and exports and especially for vehicles. Petroleum led the state economy for much of the 20th century. A nuclear plant near Alto Lucero supplies about 4.5% of Mexico's electricity, and industrial sites in the area make solvents, plastics and metal goods.",
 "Port terminals, vehicle-handling yards and bulk berths need firewater, fuel and hydraulic piping with A105 weld necks and blinds in Class 150 and 300. Power and process plants in the state ask for Class 600 and above on steam and feedwater, where ring-joint faces may apply. Plastics and solvent works lean on F316L for corrosive service. Gulf humidity and salt air speed up corrosion on exposed bolting, so state if the flanges will sit outdoors near the quay; the grade can be chosen for that.",
 ['Port terminals', 'Power generation', 'Plastics and solvents'],
 ["Can you ship flanges to the Port of Veracruz?", "Yes. Veracruz is Mexico's main Gulf port, so flanges can be shipped there directly. Name the consignee and the Incoterm; the quote confirms the shipping basis and documents."],
 ['Veracruz (city)'], ('4', 600), ('A105', 300, 150),
 'Port of Veracruz on the Gulf of Mexico (sea freight); Veracruz International Airport for air cargo'),

E('mexico/altamira', 'Altamira', 'Mexico', 'Tamaulipas (Tampico metropolitan area)',
 "Flanges for Altamira's port and industrial corridor: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Ask for a quote.",
 "Remax Forge supplies forged flanges to plant contractors, stockists and port operators in Altamira, Tamaulipas.",
 "Altamira is a port city on the Gulf of Mexico in the state of Tamaulipas, settled on 2 May 1949 and today part of the Tampico metropolitan area, which counted 859,419 people in 2020. The city itself had 79,824 residents at that census. Port business is mainly containerised cargo for ocean-going ships, and neighbouring Tampico relies on Altamira for most container handling. Average yearly rainfall over 1991 to 2020 was 986.1 mm.",
 "Because containers come straight into Altamira, plant buyers in the corridor can receive flanges close to site without trucking from Veracruz. Process plants on the Gulf coast typically order A105 and F316L weld necks in Class 150 to 600, plus blinds and spacers for turnarounds. For a shutdown, send the job list with a required-on-site date so we can tell you on the quote whether forging fits your window. Contractors bidding several plant packages can request one quote split by package and tag number.",
 ['Container port operations', 'Process plants', 'Plant turnaround contractors'],
 ["Is Altamira a good port of discharge for Tamaulipas projects?", "Often, yes. Altamira handles most containerised cargo for the Tampico area. Name it as port of discharge and the quote confirms the shipping basis."],
 ['Altamira, Tamaulipas'], ('6', 600), ('F316L', 300, 150),
 'Port of Altamira on the Gulf of Mexico (sea freight); Tampico International Airport for air cargo'),

E('mexico/monterrey', 'Monterrey', 'Mexico', 'Nuevo León (state capital)',
 "Flanges for Monterrey's steel, cement, glass and auto-parts plants: ASME B16.5 weld neck, slip-on and blind flanges, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for manufacturers and contractors in Monterrey, the industrial capital of Nuevo León.",
 "Monterrey, founded on 20 September 1596, is the capital and largest city of Nuevo León in northeastern Mexico, at about 540 m elevation, with 1,142,952 people in the city and about 5.3 million in the metropolitan area at the 2020 census. Steel is its leading sector, with mills since 1903, alongside cement, glass, auto parts and brewing. A local cement group is described as the world's third-largest, and the area counts over 13,000 manufacturing companies. Rail freight historically ran from Monterrey to the Gulf port of Tampico.",
 "Steel and glass furnaces run hot: cooling water, combustion air, natural gas and oxygen lines with A105 and F304L weld necks from Class 150 to 600. Cement kilns need large-diameter flanges on air and dust ducts. Auto-parts factories order compressed-air, hydraulic and coolant flanges in small bores, often socket weld. With freight landing on the Gulf coast and moving inland by rail or truck, buyers often consolidate a quarter's needs into one shipment; list each plant's tags so the consignment can be split on arrival.",
 ['Steel mills', 'Cement and glass', 'Auto parts manufacturing'],
 ["How do flanges reach Monterrey?", "By sea to a Gulf port such as Altamira or Veracruz, then by rail or road inland. Name your preferred port; the quote sets the delivery basis."],
 ['Monterrey'], ('20', 150), ('A105', 600, 300),
 'Gulf ports of Altamira or Veracruz, then rail or road to Monterrey (sea freight); Monterrey International Airport for air cargo'),

E('mexico/mexico-city', 'Mexico City', 'Mexico', 'Federal capital (Valley of Mexico)',
 "Flanges for Mexico City's plants, buildings and water networks: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Request a quote.",
 "Remax Forge supplies forged flanges to contractors, distributors and facility teams in Mexico City, the country's capital.",
 "Mexico City began as Tenochtitlan around 1325 on islands in Lake Texcoco and stands at about 2,240 m in the Valley of Mexico. It had 9,209,944 residents in 2020 and Greater Mexico City 21,804,515. About 50,000 industries operate in and around the metropolitan area. Parts of the city have sunk by up to nine metres as groundwater is drawn down, and they continue to subside.",
 "Ground subsidence puts movement on buried and riser piping, so water utilities and building contractors here favour weld necks over slip-ons where joints see bending, and they keep spare blinds for repairs. Factories ring the city with compressed-air, steam and process water lines in A105 and F316L. Distributors serving the capital want a broad mix of Class 150 sizes from 1/2 to 12 inch. Altitude lowers boiling point, so for steam and hot-water lines give the actual operating temperature, not a sea-level assumption.",
 ['Water utilities', 'Factories around the capital', 'Distributors and stockists'],
 ["Does Mexico City's ground subsidence affect flange choice?", "It can. Where pipes move, weld neck flanges handle bending better than slip-ons. Tell us which lines are buried or on risers so the quote suggests the right type."],
 ['Mexico City'], ('2', 150), ('F304', 300, 150),
 'Port of Veracruz, then road or rail to Mexico City (sea freight); Mexico City International Airport for air cargo'),

E('mexico/tampico', 'Tampico', 'Mexico', 'Tamaulipas (on the Pánuco River)',
 "Flanges for Tampico's oil-port heritage, terminals and plants: ASME B16.5 weld neck, slip-on and blind flanges, 3.1 MTC. Ask for a quote.",
 "Remax Forge forges flanges in Mumbai for terminal operators, plant contractors and stockists in Tampico, Tamaulipas.",
 "Tampico, founded on 13 April 1823, sits on the north bank of the Pánuco River about 10 km inland from the Gulf of Mexico, with 297,373 people in the city and 927,379 in the metropolitan area in 2020. Mexico's first oil well was drilled near the city at Ébano in 1901, and in the early 20th century Tampico was the chief oil-exporting port of the Americas. It keeps a port with rail facilities for loading tankers, while containers go mostly through neighbouring Altamira. The Chijol Canal, begun in 1901, runs 120 km south to Tuxpan.",
 "Tank farms and loading facilities on the river need Class 150 and 300 weld necks and blinds in A105 for hydrocarbon transfer, with swivel and hose-connection flanges matched to the arm. Plant contractors in the region ask for Class 600 and 900 on high-pressure service and request ring-joint facings where the line class calls for them. River humidity and salt air mean outdoor flanges benefit from an alloy or stainless grade on critical small bores. Share the line class sheet; the quote follows it item by item.",
 ['Tank farms and loading terminals', 'Plant maintenance contractors', 'River port services'],
 ["Can you quote ring-joint flanges for Tampico terminals?", "Yes. Give the ring number or the line class; we confirm the groove size from ASME B16.5 and quote the flange with a matching 3.1 certificate."],
 ['Tampico'], ('3', 600), ('A105', 150, 200),
 'Port of Tampico or neighbouring Altamira on the Gulf of Mexico (sea freight); Tampico International Airport for air cargo'),

# ---------------- Malaysia ----------------
E('malaysia/bintulu', 'Bintulu', 'Malaysia', 'Sarawak (Bintulu Division)',
 "Flanges for Bintulu's LNG, gas-to-liquids and power plants: weld neck, blind and slip-on flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to LNG, power and process contractors in Bintulu, Sarawak's energy town.",
 "Bintulu in Sarawak was a fishing village until oil and gas were found offshore in 1969, and it is now nicknamed the Energy Town of Sarawak, with 114,058 people in 2010. The Malaysia LNG complex was set up here in 1978, and the town also has a gas-to-liquids middle distillate plant, a combined-cycle power station, palm-oil and wood-waste processing, and cement production. Bintulu Port at Tanjung Kidurong, run since 1983, is described as the busiest port in Sarawak. The Samalaju Industrial Park lies 62 km away.",
 "LNG trains and gas processing run at cryogenic and high-pressure extremes, so buyers here ask for F316L and F304L weld necks rated to low temperatures, plus Class 600 to 1500 A105 or alloy flanges on compression and export lines. Gas-to-liquids units add hot hydrogen and synthesis-gas service where the grade must be checked against temperature. Palm oil mills use simpler Class 150 slip-ons for steam and process water. State the minimum design temperature for cold service; impact testing can be specified and the quote confirms it.",
 ['LNG processing', 'Gas-to-liquids and power', 'Palm oil and cement'],
 ["Do you supply low-temperature flanges for Bintulu LNG service?", "Yes, in stainless grades such as F316L and F304L. Give the minimum design temperature and any impact-test requirement; the quote confirms what we can certify."],
 ['Bintulu'], ('8', 900), ('F316L', 600, 50),
 'Bintulu Port at Tanjung Kidurong (sea freight); Bintulu Airport for air cargo'),

E('malaysia/penang', 'Penang', 'Malaysia', 'Penang state (capital George Town)',
 "Flanges for Penang's semiconductor fabs and electronics plants: stainless and carbon weld neck, slip-on and blind flanges, ASME B16.5. Ask for a quote.",
 "Remax Forge forges flanges in Mumbai for facility engineers and contractors at Penang's electronics and semiconductor plants.",
 "Penang is a state on the northwest coast of Peninsular Malaysia with 1,740,405 people in 2020 and George Town as its capital. Francis Light founded it as a free port in 1786, and in the late 20th century its economy turned to electronics manufacturing and services. The Bayan Lepas Free Industrial Zone is a major electronics hub accounting for over 5% of global semiconductor sales, and manufacturing made up 46.5% of state GDP in 2023. Penang Island links to the mainland by two bridges, and port functions moved to Seberang Perai in 1974.",
 "Chip and electronics plants need ultrapure water, process cooling water, exhaust scrubber and bulk gas piping, which means F316L weld neck and slip-on flanges with clean bores and careful packaging, plus A105 on chilled water and fire protection. Cleanroom expansion projects usually come with tight schedules and long schedules of small sizes. Ask for flanges to be bagged and capped to keep particles out; the quote confirms the protection and marking we can offer.",
 ['Semiconductor and electronics fabs', 'Cleanroom utilities', 'Contract manufacturing'],
 ["Can you supply clean stainless flanges for Penang electronics plants?", "Yes. F316L weld neck and slip-on flanges can be supplied with capped faces and bagged; state cleaning or packaging needs on the enquiry and the quote confirms them."],
 ['Penang'], ('1', 150), ('F316L', 150, 50),
 'Penang Port at Seberang Perai (sea freight); Penang International Airport for air cargo'),

E('malaysia/johor-bahru', 'Johor Bahru', 'Malaysia', 'Johor (state capital)',
 "Flanges for Johor Bahru's plants, data centres and logistics hubs: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Request a quote.",
 "Remax Forge supplies forged flanges to contractors and manufacturers in Johor Bahru, across the causeway from Singapore.",
 "Johor Bahru is the capital of Johor, founded on 10 March 1855 as Tanjung Puteri and granted city status in 1994, with 858,118 people in 2020 and about 2.5 million in its metro area. It is part of Iskandar Malaysia and the Johor-Singapore Special Economic Zone, and the causeway to Singapore is the busiest land border crossing in the world, carrying about 3,000 logistics lorries a day. The Port of Tanjung Pelepas, described as the world's 11th-busiest port, is Malaysia's largest transshipment hub. Plastics, electrical and electronics, and food processing are named local industries.",
 "Factories in the special economic zone run process cooling, compressed air and steam on A105 and F316L flanges in Class 150 and 300, while plants with plastics extrusion add hot-oil heating loops at higher temperatures. Food processors want stainless with hygienic surface finish. Contractors serving both sides of the border often split one order between a Johor site and a Singapore site; list the two consignees and we quote the delivery basis for each.",
 ['Plastics and electronics plants', 'Food processing', 'Cross-border logistics'],
 ["Can one order be split between Johor Bahru and Singapore?", "Yes. List both consignees with their items; the quote shows the split and the delivery basis for each destination."],
 ['Johor Bahru'], ('2-1/2', 300), ('F304', 150, 200),
 'Port of Tanjung Pelepas (sea freight); Senai International Airport for air cargo'),

E('malaysia/kuala-lumpur', 'Kuala Lumpur', 'Malaysia', 'Federal Territory (national capital)',
 "Flanges for Kuala Lumpur's buildings, utilities and contractors: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for building-services contractors, consultants and distributors in Kuala Lumpur.",
 "Kuala Lumpur, established in 1857, is Malaysia's federal capital and a Federal Territory enclaved within Selangor, with 2,075,600 residents in early 2024 and about 8.8 million in Greater Kuala Lumpur. It was Selangor's capital until 1978 and became federal territory on 1 February 1974. Services account for about 83% of employment, with manufacturing and construction making up the rest, and the metro economy was about RM697 billion in 2024. Port Klang marks the western edge of Greater Kuala Lumpur.",
 "Towers and malls in the capital run district cooling, chilled-water and firewater systems, so most demand is Class 150 A105 weld neck, slip-on and blind flanges in 4 to 20 inch. Consultants specify grade, facing and testing, and contractors want each floor or riser kept as its own lot. Regional distributors based here also stock small-bore stainless for industrial customers across Selangor. Attach the consultant's specification and we quote item by item against it.",
 ['District cooling and high-rise buildings', 'Distributors and traders', 'Manufacturing in the Klang Valley'],
 ["Which port do you use for Kuala Lumpur orders?", "Usually Port Klang at the western edge of Greater Kuala Lumpur. Name the consignee and Incoterm; the quote confirms the shipping basis."],
 ['Kuala Lumpur'], ('14', 150), ('A105', 150, 50),
 'Port Klang (sea freight); Kuala Lumpur International Airport for air cargo'),

# ---------------- South Africa ----------------
E('south-africa/durban', 'Durban', 'South Africa', 'KwaZulu-Natal (eThekwini metro)',
 "Flanges for Durban's port, sugar refineries and manufacturing: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Ask for a quote.",
 "Remax Forge supplies forged flanges to plant engineers, port contractors and stockists in Durban, KwaZulu-Natal's largest city.",
 "Durban, eThekwini in Zulu, is the largest city in KwaZulu-Natal, with about 4.2 million people in the metro in 2022, and gained city status in 1935. The Port of Durban, once called Port Natal, is the busiest in South Africa and the fourth-busiest in the Southern Hemisphere. The metro produced 59.9% of provincial and 9.6% of national GDP in 2018, led by finance, manufacturing, trade and transport. Sugar refining is a major industry, fed by the cane grown mostly in the province, and the N3 freeway carries freight inland to the Witwatersrand.",
 "Sugar mills and refineries run steam, juice, syrup and condensate lines, where A105 weld necks in Class 150 and 300 handle utilities and F316L covers acidic or hot sugar service. Port engineering and container terminals add firewater and fuel lines. Inland customers on the Witwatersrand often receive goods cleared at Durban and trucked up the N3; give the final delivery address and the quote shows the basis. During crushing season mills cannot stop, so order spares ahead of the off-crop maintenance window.",
 ['Sugar refining', 'Port and terminal engineering', 'Manufacturing'],
 ["Can Durban be the port for inland South African orders?", "Yes. Durban is South Africa's busiest port and freight continues inland by road. Give the final site; the quote sets the delivery basis."],
 ['Durban'], ('10', 150), ('F316', 150, 150),
 'Port of Durban (sea freight); King Shaka International Airport for air cargo'),

E('south-africa/cape-town', 'Cape Town', 'South Africa', 'Western Cape (provincial capital)',
 "Flanges for Cape Town's boat building, renewable energy and city projects: ASME B16.5 weld neck, slip-on and blind flanges, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for marine, energy and building contractors in Cape Town, on Table Bay.",
 "Cape Town, founded by the Dutch in 1652, is South Africa's oldest city, the capital of the Western Cape and the seat of Parliament, with 4,772,846 people in the metro in 2022. Its harbour sits on land reclaimed from Table Bay, with the foreshore expansion completed in 1945. The economy produced about 121 billion US dollars in 2020, and the article highlights technology, finance, tourism, boat building and renewable energy among its activities.",
 "Boat builders and marine repair yards use seawater-resistant stainless and duplex flanges on cooling and ballast circuits, often small bore with socket weld ends. Renewable projects across the Western Cape add flanged water, firewater and balance-of-plant lines in Class 150 and 300. Water-supply and treatment plants use duplex and F316L on brine and treated-water service. State the seawater exposure on the enquiry so the grade is chosen for chloride resistance.",
 ['Boat building and marine repair', 'Renewable energy projects', 'Water and building services'],
 ["Which flange grades suit seawater service in Cape Town?", "Duplex F51 and F316L are the usual choices for seawater and brine. Give the temperature and chloride level; we check the rating before quoting."],
 ['Cape Town'], ('1-1/2', 300), ('duplex F51', 150, 50),
 'Port of Cape Town on Table Bay (sea freight); Cape Town International Airport for air cargo'),

E('south-africa/secunda', 'Secunda', 'South Africa', 'Mpumalanga (Govan Mbeki municipality)',
 "Flanges for Secunda's synthetic fuel complex and coal mines: weld neck, blind and slip-on flanges to ASME B16.5, Class 150-2500. Get a quote.",
 "Remax Forge supplies forged flanges to maintenance and project contractors around the synthetic fuel complex and coal mines at Secunda.",
 "Secunda in Mpumalanga was founded in 1974 after the oil crisis of 1973, with its first residents arriving in 1976, and had 40,198 people in 2011. It is built around a coal-to-liquids complex described as the largest coal liquefaction plant in the world, commissioned in 1980 and 1982, which turns gasified coal into synthetic fuel, diesel and chemicals. Four underground mines supply about 37.3 million tonnes of coal a year, the largest underground coal complex in South Africa, with water drawn from Grootdraai Dam. A 301 m chimney stands over the works. Secunda is about 530 km from Durban.",
 "Gasifiers, synthesis-gas loops and steam systems run at high pressure and temperature, so contractors here order Class 600 to 2500 weld necks in A105 and alloy grades, often with ring-joint faces, along with blinds for isolation during shutdowns. Mines need Class 150 and 300 flanges on dewatering, slurry and compressed-air lines. Because the site is inland, freight lands at Durban and travels by road; give the delivery gate and any site access rules and the quote reflects them.",
 ['Coal-to-liquids synthetic fuels', 'Underground coal mining', 'Shutdown and maintenance contractors'],
 ["Do you supply high-pressure flanges for Secunda's gasification units?", "Yes, up to Class 2500 under ASME B16.5. Give the line class, design temperature and facing; the quote confirms grade and rating."],
 ['Secunda, Mpumalanga'], ('6', 1500), ('A105', 900, 300),
 'Port of Durban, about 530 km away, then road delivery (sea freight); OR Tambo International Airport, Johannesburg, for air cargo'),

E('south-africa/johannesburg', 'Johannesburg', 'South Africa', 'Gauteng (provincial capital)',
 "Flanges for Johannesburg's mines, steel and cement plants and distributors: ASME B16.5 weld neck, slip-on and blind flanges. Request a quote.",
 "Remax Forge forges flanges in Mumbai for mining houses, manufacturers and stockists in Johannesburg, delivered through South African ports.",
 "Johannesburg was established in 1886 after gold was discovered on the Witwatersrand and is now Gauteng's capital, with 4,803,262 people in the metro in 2022, at an elevation of 1,753 m. It produces about 16% of South Africa's GDP and hosts the JSE stock exchange and the Constitutional Court. Mining, the founding industry, now employs 0.7% of workers, while manufacturing, including steel and cement plants, employs 12%. The city has no seaport; City Deep, described as the largest dry port in the world, receives about half of the cargo landed at Durban and Cape Town.",
 "Mines in Gauteng run deep dewatering, compressed air and backfill lines on Class 300 to 900 flanges, often large bore. Steel and cement works need furnace cooling, kiln air and gas mains. Distributors at City Deep keep wide shelves of Class 150 A105 and F316L for contractors across Gauteng. Send stock replenishment orders by size and class, and ask for each pallet to be listed separately on the packing list so goods can be received straight into the warehouse.",
 ['Mining', 'Steel and cement plants', 'Industrial distributors'],
 ["How do flanges reach Johannesburg if it has no seaport?", "They land at Durban or Cape Town and travel inland to City Deep dry port or direct to site. The quote sets the delivery basis you choose."],
 ['Johannesburg'], ('12', 600), ('A105', 900, 50),
 'Port of Durban or Cape Town, then rail or road to City Deep dry port (sea freight); OR Tambo International Airport for air cargo'),

# ---------------- Indonesia ----------------
E('indonesia/jakarta', 'Jakarta', 'Indonesia', 'Special Capital Region of Jakarta',
 "Flanges for Jakarta's port, buildings and industrial buyers: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a written quote.",
 "Remax Forge supplies forged flanges to contractors, distributors and facility teams in Jakarta, through the port of Tanjung Priok.",
 "Jakarta, on the northwest coast of Java, is the Special Capital Region of Indonesia with 11,010,514 registered residents in mid-2025 and about 41.9 million in the wider metro. The Dutch East India Company seized the settlement in 1619 and named it Batavia. The Port of Tanjung Priok in North Jakarta is Indonesia's largest and busiest, while Sunda Kelapa still serves traditional inter-island vessels. Wholesale and retail trade made up 18.01% of the economy in 2024, and the Istiqlal Mosque is the largest in Southeast Asia.",
 "Jakarta buyers range from high-rise contractors to stockists supplying factories across the metro. Building services take Class 150 A105 weld neck, slip-on and blind flanges for chilled water, firewater and pumped drainage, important in a low-lying coastal city. Distributors ask for mixed small-bore stainless and carbon pieces. Indonesian imports often need importer documents prepared in advance; tell us the importer of record and any certification the importer needs, and the quote confirms which documents ship with the goods.",
 ['High-rise and commercial buildings', 'Industrial distributors', 'Port and drainage works'],
 ["Can you ship flanges to Tanjung Priok?", "Yes. Tanjung Priok is Indonesia's largest port. Name the importer of record and Incoterm; the quote confirms the documents and shipping basis."],
 ['Jakarta'], ('16', 150), ('A105', 150, 250),
 'Port of Tanjung Priok, North Jakarta (sea freight); Soekarno-Hatta International Airport for air cargo'),

E('indonesia/batam', 'Batam', 'Indonesia', 'Riau Islands province',
 "Flanges for Batam's shipyards and free-trade-zone factories: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Request a quote.",
 "Remax Forge forges flanges in Mumbai for shipyards, fabricators and electronics plants in Batam, about 20 km from Singapore.",
 "Batam is the largest city in the Riau Islands province, with 1,296,960 people in mid-2025, on an island about 20 km off Singapore's south coast. It grew as an industrial boomtown in a free trade zone inside the Indonesia-Malaysia-Singapore Growth Triangle, and an industrial authority manages a 415 km² complex. Shipbuilding and electronics are the key industries; a single factory makes about 70% of the world's tracking tags, and a large AI data centre is planned. In the 1960s a petroleum logistics base operated on nearby Sambu Island. Ferry terminals link Batam with Singapore, Bintan and Johor Bahru.",
 "Batam shipyards build and repair vessels, so they order seawater, ballast and fuel flanges in A105, F316L and duplex, from small socket weld pieces to large blinds for hydrotest. Offshore module fabricators add Class 600 to 1500 weld necks with ring-joint faces. Electronics plants want clean stainless for ultrapure water and process cooling. Free-trade-zone status can simplify import paperwork; state your zone and importer details and the quote confirms the documents.",
 ['Shipbuilding and repair', 'Offshore module fabrication', 'Electronics manufacturing'],
 ["Do you supply flanges for Batam shipyards?", "Yes. Give the classification society and piping class; each flange ships with a 3.1 certificate the surveyor can check."],
 ['Batam'], ('5', 300), ('duplex F51', 600, 100),
 'Batam port terminals in the free trade zone (sea freight); Hang Nadim International Airport for air cargo'),

E('indonesia/surabaya', 'Surabaya', 'Indonesia', 'East Java (provincial capital)',
 "Flanges for Surabaya's shipyard, heavy equipment and food plants: ASME B16.5 weld neck, slip-on and blind flanges with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to shipbuilders, equipment makers and processors in Surabaya, East Java's capital.",
 "Surabaya, founded on 31 May 1293 and known as the City of Heroes, is the capital and largest city of East Java, with 3,003,860 people in mid-2025 and about 10 million in its metro area. It lies on the Madura Strait and is linked to Madura island by the Suramadu Bridge. The Port of Tanjung Perak is Indonesia's second-busiest seaport after Tanjung Priok. The city has a large shipyard and naval schools, and shipbuilding, heavy equipment, food processing, electronics and furniture are named industries. Nominal GDP was Rp 715 trillion in 2023.",
 "Shipyard work calls for seawater, fuel and ballast flanges in A105 and duplex, while heavy-equipment makers order hydraulic flanges in Class 600 and above with tight face finish. Food processors use F316L slip-ons and weld necks for steam, brine and process water. Sugar, tobacco and coffee have long moved through the port, and processors in those trades still run boiler and dryer lines. Group items by shipyard hull or by plant, and the quote keeps certificates in the same order.",
 ['Shipbuilding', 'Heavy equipment manufacturing', 'Food and agricultural processing'],
 ["Can flanges be shipped direct to Tanjung Perak?", "Yes. Tanjung Perak is Indonesia's second-busiest port and serves Surabaya directly. Name the importer and Incoterm; the quote confirms the basis."],
 ['Surabaya'], ('2', 600), ('F316', 300, 250),
 'Port of Tanjung Perak, Surabaya (sea freight); Juanda International Airport for air cargo'),

E('indonesia/balikpapan', 'Balikpapan', 'Indonesia', 'East Kalimantan',
 "Flanges for Balikpapan's refinery, oilfield services and port: weld neck, blind and slip-on flanges to ASME B16.5, Class 150-1500. Get a quote.",
 "Remax Forge forges flanges in Mumbai for refinery, oilfield service and maintenance contractors in Balikpapan, East Kalimantan.",
 "Balikpapan lies on the east coast of Borneo in East Kalimantan, with 688,318 people at the 2020 census. Oil was first drilled here on 10 February 1897, and a refinery covering 2.5 km² has worked in the city since 1922; the wartime bombing burned both the seaport and the refinery. Several oilfield service companies keep regional bases in the city, which is the largest in Kalimantan by GDP and its financial centre. The Port of Semayang was the province's second-busiest seaport, and Kariangau handles containers and industrial cargo.",
 "Refinery turnarounds bring long lists of Class 300 to 1500 weld necks, blinds and ring-joint flanges in A105 and alloy grades, with hot hydrocarbon service checked against ASME B16.5 temperature ratings. Oilfield service bases keep stocks of wellsite and manifold flanges and want quick replenishment of standard sizes. Coastal humidity on Borneo is high, so ask for flanges to be capped and wrapped for storage on site, and the quote confirms the protection.",
 ['Oil refining', 'Oilfield services', 'Port and industrial cargo'],
 ["Can you quote a refinery turnaround list for Balikpapan?", "Yes. Send the full list with line classes and the required-on-site date; the quote states each item and whether the timing can be met."],
 ['Balikpapan'], ('8', 1500), ('A105', 300, 300),
 'Kariangau or Semayang port, Balikpapan (sea freight); Sepinggan Airport for air cargo'),

# ---------------- South Korea ----------------
E('south-korea/incheon', 'Incheon', 'South Korea', 'Incheon Metropolitan City (Seoul Capital Area)',
 "Flanges for Incheon's port, bio plants and car factory: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Request a written quote.",
 "Remax Forge supplies forged flanges to manufacturers, bio plants and port contractors in Incheon, west of Seoul.",
 "Incheon is a metropolitan city in the Seoul Capital Area with 3,015,482 people in January 2026, and in 2003 it became South Korea's first free economic zone. Incheon Port is the country's second-largest after Busan, with ferries to Dalian, Qingdao, Tianjin and other Chinese ports. Car manufacturing in Bupyeong and industrial parks at Juan and Namdong anchor its industry, and its bio-manufacturing capacity of 330 kl a year ranks second in the world. Incheon International Airport ranks fourth worldwide for cargo. The city hosted the 2014 Asian Games.",
 "Bio and pharmaceutical plants need F316L flanges with documented material and surface finish on clean steam, water-for-injection and process lines, often in small bores. The car plant and parts suppliers in the industrial parks use compressed air, coolant and utility mains in A105. Port contractors add firewater and fuel transfer lines. Korean buyers often ask for full traceability and dimensional reports; list any inspection or report you need and the quote confirms it.",
 ['Bio and pharmaceutical manufacturing', 'Automotive plants', 'Port and logistics'],
 ["Can you supply stainless flanges for Incheon bio plants?", "Yes. F316L weld neck and slip-on flanges with 3.1 certificates; state surface finish and cleaning needs and the quote confirms them."],
 ['Incheon'], ('1-1/4', 300), ('F316L', 150, 150),
 'Incheon Port (sea freight); Incheon International Airport for air cargo'),

E('south-korea/ulsan', 'Ulsan', 'South Korea', 'Ulsan Metropolitan City (Yeongnam)',
 "Flanges for Ulsan's refineries, shipyard and car plant: weld neck, blind and slip-on flanges to ASME B16.5, Class 150-2500, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for refinery, shipyard and petrochemical contractors in Ulsan, South Korea's industrial capital.",
 "Ulsan is a metropolitan city in the Yeongnam region, 70 km north of Busan, with 1,098,421 people in February 2026 and the highest GDP per head of any Korean region. It holds what is described as the world's largest car assembly plant, with capacity of 1.7 million vehicles a year from 50,000 in 1968, and the world's largest shipyard. Two refineries run here, one of 840,000 barrels a day described as the world's third-largest and another of 669,000 barrels a day, and a large petrochemical expansion is due by 2026. The city was promoted to metropolitan status on 15 July 1997.",
 "Refinery and petrochemical maintenance in Ulsan means Class 300 to 2500 weld necks, ring-joint flanges and blinds in A105 and alloy grades for hydroprocessing, crude and steam service. The shipyard buys seawater, ballast, cargo and fuel flanges in huge quantities, usually against a class society's rules. Car plant utilities use simpler Class 150 pieces. Send the line class and the ring number where relevant; the quote confirms groove dimensions from ASME B16.5.",
 ['Oil refining and petrochemicals', 'Shipbuilding', 'Automotive assembly'],
 ["Do you supply ring-joint flanges for Ulsan refineries?", "Yes. Give the ring number or line class; we confirm groove size from ASME B16.5 and supply each flange with a 3.1 certificate."],
 ['Ulsan'], ('10', 900), ('A105', 1500, 200),
 'Port of Ulsan (sea freight); Ulsan Airport or Gimhae International Airport for air cargo'),

E('south-korea/busan', 'Busan', 'South Korea', 'Busan Metropolitan City (Yeongnam)',
 "Flanges for Busan's port, ship repair and industrial region: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Ask for a quote.",
 "Remax Forge supplies forged flanges to marine engineers, ship repairers and traders in Busan, South Korea's busiest port city.",
 "Busan, separated from South Gyeongsang Province in 1963, is a metropolitan city of 3,285,147 people in January 2026. Busan Port is South Korea's busiest and, as of 2025, the world's sixth-largest container port, handling 21.81 million TEU in 2020 across 43 container berths at the North Port and Busan New Port. The city sits in the Southeastern Maritime Industrial Region, South Korea's largest industrial area, and shipbuilding is part of its economy, though services make up 75.8% of output. It hosted the 2002 Asian Games and APEC in 2005.",
 "Ship repairers and marine engineers in Busan want quick-turn seawater, fuel and ballast flanges in A105, F316L and duplex, often in odd sizes for replacement work; send the dimensions of the old flange with the order. Container terminals need firewater and reefer cooling lines. Some ship equipment follows Japanese or Korean flange standards rather than ASME, so say if a part must match one; we confirm what we can supply.",
 ['Ship repair and marine engineering', 'Container terminal services', 'Marine trading'],
 ["Can you match a flange removed from a ship in Busan?", "Send the outside diameter, bolt circle, bolt count and thickness; we check it against ASME B16.5 and confirm on the quote whether we can match it."],
 ['Busan'], ('3', 150), ('F316L', 300, 50),
 'Busan Port, North Port or Busan New Port (sea freight); Gimhae International Airport for air cargo'),

E('south-korea/seoul', 'Seoul', 'South Korea', 'Seoul Special Metropolitan City (national capital)',
 "Flanges for Seoul's engineering firms, buildings and IT plants: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for EPC engineering offices, contractors and distributors headquartered in Seoul.",
 "Seoul, founded in 18 BC by Baekje, is South Korea's capital with 9,579,449 residents in early 2026 and about 26 million in the capital region. Its metro economy ranked sixth in the world in 2022, with city GDP of 421.6 billion US dollars in 2024, and the headquarters of the country's largest industrial groups are here. Manufacturing has shifted toward IT, electronics and assembly. The city hosted the 1988 Olympics and the 2010 G20 summit, and its subway carries over 8 million passengers a day on about 940 km of track.",
 "Many international EPC projects are engineered and purchased from Seoul head offices, so buyers here send full material requisitions with project specifications, inspection plans and vendor data requirements. We quote each line against the requisition, with ASME B16.5 dimensions and 3.1 certificates, and confirm any third-party inspection access on the quote. Building contractors in the capital also order Class 150 flanges for district heating, chilled water and firewater.",
 ['EPC engineering head offices', 'District heating and buildings', 'IT and electronics plants'],
 ["Can you quote against a Seoul EPC material requisition?", "Yes. Send the requisition, specification and inspection plan; the quote answers each line and lists the documents supplied."],
 ['Seoul'], ('18', 150), ('F304', 150, 100),
 'Incheon Port (sea freight); Incheon International Airport for air cargo'),

# ---------------- Turkey ----------------
E('turkey/istanbul', 'Istanbul', 'Turkey', 'Istanbul Province (Marmara Region)',
 "Flanges for Istanbul's industry, contractors and stockists: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Request a quote.",
 "Remax Forge supplies forged flanges to contractors, traders and manufacturers in Istanbul, Turkey's largest city.",
 "Istanbul, astride the Bosporus between the Black Sea and the Sea of Marmara, is Turkey's largest city, with 15,754,053 people in the metropolitan municipality at the end of 2025. It produces about 30% of Turkey's economy, and the Istanbul–İzmit corridor is one of the country's main industrial regions. The city has two international airports and several ports, and its historic areas became a UNESCO World Heritage Site in 1985. It lies near the North Anatolian Fault.",
 "Istanbul traders supply contractors across Turkey, the Balkans and the Caucasus, so they order wide ranges of Class 150 and 300 A105 and F316L flanges in standard sizes to restock. Industrial plants along the Marmara coast need steam, cooling and process lines. Seismic design on buildings and infrastructure favours weld necks on large risers. Exporters re-shipping onwards should say so on the enquiry; we supply documents that list origin and heat numbers clearly.",
 ['Pipe traders and stockists', 'Marmara industrial corridor', 'Infrastructure and buildings'],
 ["Do you supply stock orders for Istanbul traders?", "Yes. Send the size and class list; each pallet's contents and heat numbers are listed on the packing list."],
 ['Istanbul'], ('1', 300), ('A105', 150, 300),
 'Istanbul-area ports on the Sea of Marmara (sea freight); Istanbul Airport for air cargo'),

E('turkey/izmir', 'Izmir', 'Turkey', 'İzmir Province (Aegean Region)',
 "Flanges for Izmir's export port, free zone and Aegean industry: ASME B16.5 weld neck, slip-on and blind flanges with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for manufacturers, free-zone plants and contractors in Izmir, on the Aegean.",
 "İzmir, the ancient Smyrna, is the main city of the Aegean Region, with about 3.5 million in the city and 4,504,184 in the province at the end of 2025. The Port of Alsancak is Turkey's main export port by freight, handling 85–90% of the region's exports and about a fifth of the country's, with annual container capacity near one million, and the city's free zone leads Turkey's free zones. Industry makes up 30.5% of the regional economy. The city hosts the İzmir International Fair, and the 2020 Aegean earthquake struck it hard.",
 "Free-zone manufacturers run process cooling, compressed air and steam on A105 and F316L flanges in Class 150 and 300. Food and agricultural processors in the Aegean region need stainless for washing, brine and steam. Export-oriented plants often need certificates in a set order for their own customers' audits; tell us the format, and the quote lists the documents supplied with the goods.",
 ['Free-zone manufacturing', 'Food and agricultural processing', 'Port and export logistics'],
 ["Can you ship to Izmir's free zone?", "Yes. Name the free-zone consignee and Incoterm; the quote confirms the shipping basis and documents."],
 ['İzmir'], ('2-1/2', 150), ('F316', 150, 100),
 'Port of İzmir (Alsancak) (sea freight); İzmir Adnan Menderes Airport for air cargo'),

E('turkey/mersin', 'Mersin', 'Turkey', 'Mersin Province (Mediterranean Region)',
 "Flanges for Mersin's seaport, free zone and nuclear-plant region: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Ask for a quote.",
 "Remax Forge supplies forged flanges to port operators, free-zone plants and contractors in Mersin, on Turkey's Mediterranean coast.",
 "Mersin is the capital of Mersin Province on the Mediterranean, with 1,954,279 people in the province in 2024 and the longest seashore in Turkey. Its natural harbour holds the Port of Mersin, described as Turkey's largest seaport, with capacity for 6,000 ships a year. The Mersin Free Zone, Turkey's first, opened in 1986. Turkey's first nuclear power plant is under construction at Akkuyu, about 80 miles to the west, Çukurova International Airport opened in August 2024, and a ferry runs to Famagusta. Citrus, cotton and olives are grown in the region.",
 "Port and free-zone users need firewater, fuel and hydraulic flanges in A105 and stainless. Construction around the nuclear project brings demand for quality-controlled Class 150 to 900 weld necks with full traceability; say if a specific nuclear or quality programme applies, and we confirm on the quote whether we can meet it before you order. Citrus and cotton processing plants use stainless slip-ons on washing and steam service.",
 ['Port and free-zone operations', 'Energy construction', 'Agricultural processing'],
 ["Can you ship to the Port of Mersin?", "Yes. Mersin is described as Turkey's largest seaport. Name the consignee and Incoterm; the quote confirms the shipping basis."],
 ['Mersin'], ('6', 900), ('F304', 300, 250),
 'Port of Mersin (sea freight); Çukurova International Airport for air cargo'),

# ---------------- Vietnam ----------------
E('vietnam/vung-tau', 'Vung Tau', 'Vietnam', 'Ho Chi Minh City (Vũng Tàu ward, formerly Bà Rịa–Vũng Tàu)',
 "Flanges for Vung Tau's offshore support bases and coastal projects: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for offshore service, marine and construction contractors in Vung Tau.",
 "Vũng Tàu became a ward of Ho Chi Minh City on 16 June 2025, covering the historic downtown of the former city of Vũng Tàu in Bà Rịa–Vũng Tàu province, with 117,413 people at the end of 2024. It is the southernmost point of Ho Chi Minh City's mainland, at the Nghinh Phong cape once called Cap Saint-Jacques, about 95 km south-east of Saigon ward, and faces Gành Rái Bay and the South China Sea. Its beaches, lighthouse and the Christ of Vũng Tàu statue draw visitors.",
 "Offshore support bases and marine fabricators along the coast use seawater-resistant duplex and F316L flanges on cooling and fire systems, and Class 600 to 1500 weld necks with ring-joint faces for topside and wellhead-area piping. Hotels and resorts on the beaches need Class 150 slip-ons for water and firewater. Salt spray is constant, so ask for flanges to be capped and wrapped for outdoor storage; the quote confirms the protection.",
 ['Offshore support and marine fabrication', 'Coastal construction', 'Hotels and resorts'],
 ["Which flanges suit offshore work out of Vung Tau?", "Duplex F51 and F316L for seawater lines, and Class 600 to 1500 weld necks with ring-joint faces for high-pressure piping. Send the line class to confirm."],
 ['Vũng Tàu'], ('4', 1500), ('duplex F51', 300, 150),
 'Ports in the Vũng Tàu and Cái Mép area (sea freight); Tan Son Nhat International Airport for air cargo'),

E('vietnam/hai-phong', 'Hai Phong', 'Vietnam', 'Red River Delta (centrally governed city)',
 "Flanges for Hai Phong's port, shipbuilding and steel-pipe plants: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to shipyards, factories and contractors in Hai Phong, northern Vietnam's main port city.",
 "Hải Phòng is a centrally governed city in the Red River Delta, enlarged on 12 June 2025 when Hải Dương province merged into it, with 4,664,124 people in 2025. Haiphong Port on the Cấm River has the Hoang Dieu, Chua Ve and Dinh Vu docks. Factories make cement, iron, steel pipes, textiles, paper, plastic pipes, motorbikes and ships, and between 2000 and 2007 shipbuilding and steel pipes were among the fastest-growing industries, creating 112,600 industrial jobs. A polyester fibre plant using refinery by-products is planned, and the Kunming–Haiphong railway upgrade was approved in 2025.",
 "Shipyards on the river need seawater, ballast and fuel flanges in large numbers, while cement and steel-pipe plants run kiln air, cooling water and hydraulic lines on A105 weld necks. Factories in the industrial zones order Class 150 and 300 stainless for chemical and process water. Pipe manufacturers sometimes ask for flanges matched to their own pipe ends; state the outside diameter and wall thickness so the bore is machined to suit.",
 ['Shipbuilding', 'Cement and steel pipe', 'Industrial zone factories'],
 ["Can you ship flanges to Haiphong Port?", "Yes. Name the dock or terminal, consignee and Incoterm; the quote confirms the shipping basis."],
 ['Haiphong'], ('14', 300), ('A105', 300, 100),
 'Haiphong Port on the Cấm River (sea freight); Cat Bi International Airport for air cargo'),

E('vietnam/hanoi', 'Hanoi', 'Vietnam', 'Red River Delta (national capital)',
 "Flanges for Hanoi's industrial parks, utilities and contractors: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Request a quote.",
 "Remax Forge forges flanges in Mumbai for contractors, industrial-park tenants and distributors in Hanoi, Vietnam's capital.",
 "Hanoi, named Thăng Long when it became the capital in 1010, is a centrally governed city in the Red River Delta with 8,855,946 people in 2025 and an area of 3,359.84 km². Its industrial output grew by 15–19% a year between 1991 and 2005, and in 2013 it produced 12.6% of Vietnam's GDP and attracted 22% of its investment capital. The city tops Vietnam's divisions on the human development index, hosts 83 foreign embassies, and opened Metro Line 3 on 8 August 2024. Trains run to the port of Hải Phòng.",
 "Industrial parks around the capital host electronics, food and consumer-goods factories that need F316L for process water and A105 for steam, compressed air and firewater, mostly Class 150 and 300. Metro and public building projects order large-diameter blinds and weld necks for water and drainage. Freight lands at Hải Phòng and travels by road or rail to Hanoi; give the final delivery site and the quote sets the basis.",
 ['Industrial parks', 'Metro and public infrastructure', 'Distributors'],
 ["How do flanges reach Hanoi?", "By sea to Haiphong Port, then road or rail to Hanoi. Give the final site; the quote sets the delivery basis."],
 ['Hanoi'], ('5', 150), ('F304', 150, 250),
 'Haiphong Port, then road or rail to Hanoi (sea freight); Noi Bai International Airport for air cargo'),

# ---------------- Bangladesh ----------------
E('bangladesh/dhaka', 'Dhaka', 'Bangladesh', 'Dhaka Division (national capital)',
 "Flanges for Dhaka's textile, dyeing and tannery plants: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a written quote.",
 "Remax Forge supplies forged flanges to textile mills, dyeing houses and contractors in Dhaka, Bangladesh's capital.",
 "Dhaka, established in 1610 as Jahangirnagar, is the capital and largest city of Bangladesh, on the Buriganga River, with about 36.6 million people in its metro area. It is a centre of textile wet processing with between 500 and 700 washing and dyeing factories, and 155 tanneries; Tejgaon, Shyampur and Hazaribagh are its industrial areas. The Adamjee Jute Mills was once the largest jute mill in the world. More than 750 companies are listed on the Dhaka Stock Exchange. A rail link runs to the river port of Narayanganj.",
 "Dyeing and washing plants run hot water, steam, caustic and dye-liquor lines, so they order A105 for steam and boiler work and F316L where chemicals or hot effluent flow, mostly Class 150 and 300. Effluent treatment plants need stainless flanges on aeration and sludge lines. Tanneries add acid-resistant grades. Garment-sector factories expand quickly and often order small mixed quantities; give the machine maker's nozzle sizes so each flange mates first time.",
 ['Textile dyeing and washing', 'Tanneries', 'Effluent treatment'],
 ["Which flanges do Dhaka dyeing plants use?", "Mostly A105 on steam and F316L on dye liquor and effluent, Class 150 and 300. Send the fluid and temperature; we check the rating before quoting."],
 ['Dhaka'], ('2', 300), ('F316L', 300, 100),
 'Port of Chittagong, then road or rail to Dhaka (sea freight); Hazrat Shahjalal International Airport for air cargo'),

E('bangladesh/chittagong', 'Chittagong', 'Bangladesh', 'Chittagong Division (divisional capital)',
 "Flanges for Chittagong's refinery, steel, power and shipyard work: weld neck, blind and slip-on flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for refinery, steel, power and shipbuilding contractors in Chittagong, Bangladesh's port city.",
 "Chittagong, officially Chattogram since 2018, is Bangladesh's second-largest city, with 3,230,507 people in 2022, on the Karnaphuli River. The Port of Chittagong, a natural harbour, is the busiest in Bangladesh and exports tea, jute and petroleum products. The city is home to the country's largest oil refinery, large steel and power projects, and a shipyard building medium-sized ocean-going vessels, and it generates about 40% of national industrial output and 80% of international trade. The Karnaphuli Tunnel is the first underwater road tunnel in South Asia.",
 "Refinery maintenance needs Class 300 to 1500 weld necks, blinds and ring-joint flanges in A105 and alloy grades. Steel and power plants order large-bore A105 on cooling water and steam, while the shipyard needs seawater, ballast and fuel flanges in duplex and F316L. Garment exporters add boiler and dyeing lines. Since goods land at the port in the city, site deliveries are short; name the consignee and the quote sets the basis.",
 ['Oil refining', 'Steel and power plants', 'Shipbuilding'],
 ["Can you ship flanges direct to the Port of Chittagong?", "Yes. It is Bangladesh's busiest port. Name the consignee and Incoterm; the quote confirms the shipping basis and documents."],
 ['Chittagong'], ('12', 300), ('A105', 600, 150),
 'Port of Chittagong on the Karnaphuli River (sea freight); Shah Amanat International Airport for air cargo'),

E('bangladesh/narayanganj', 'Narayanganj', 'Bangladesh', 'Dhaka Division (Narayanganj District)',
 "Flanges for Narayanganj's jute, textile and knitwear plants: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Ask for a quote.",
 "Remax Forge supplies forged flanges to jute mills, knitting and dyeing factories in Narayanganj, south-east of Dhaka.",
 "Narayanganj is the seat of Narayanganj District, about 16 km south-east of Dhaka, with 967,951 people in 2022 and a city corporation set up on 5 May 2011. It is a centre of business and industry, especially the jute trade and jute processing and the textile sector, and its many jute mills earned it the name Dundee of Bangladesh. Literacy stands at 83.66%, well above the national 74.80%. A river port and four railway stations serve the city.",
 "Jute mills and textile factories here run boilers, steam headers and humidification systems, so the bulk of demand is Class 150 and 300 A105 weld neck and slip-on flanges, with F316L on dyeing and chemical dosing lines. Many mills replace old equipment piecemeal and need flanges matched to existing pipework; send the outside diameter, bolt circle and number of holes of the flange you are replacing. Mixed small orders can be grouped by factory.",
 ['Jute mills', 'Knitwear and textile dyeing', 'Boiler and steam systems'],
 ["Can you match old flanges in a Narayanganj jute mill?", "Usually. Send the outside diameter, bolt circle, bolt holes and thickness; we check against ASME B16.5 and confirm on the quote."],
 ['Narayanganj'], ('6', 150), ('A105', 150, 200),
 'Port of Chittagong, then road or river to Narayanganj (sea freight); Hazrat Shahjalal International Airport, Dhaka, for air cargo'),

# ---------------- Nigeria ----------------
E('nigeria/lagos', 'Lagos', 'Nigeria', 'Lagos State',
 "Flanges for Lagos refinery, shipyards, fertiliser and port projects: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for EPC contractors, shipyards and distributors in Lagos, Nigeria's commercial capital.",
 "Lagos, in south-western Nigeria, is the leading financial centre of West and Central Africa and generates about 30–35% of Nigeria's GDP. It was the national capital until the seat of government moved to Abuja on 12 December 1991. The Port of Lagos at Apapa handles more than half of Nigeria's maritime trade, alongside Tin Can Island and the Lekki Deep Sea Port, commissioned in 2023. A refinery in Lekki began operating in December 2023 at 650,000 barrels a day, a fertiliser plant has made 3 million tonnes a year since 2022, and three of Nigeria's four largest shipyards are in Lagos.",
 "The refinery and the fertiliser plant need Class 300 to 2500 weld necks, blinds and ring-joint flanges in A105 and alloy grades, plus F316L on ammonia and urea service. Shipyards and dry docks order seawater and fuel flanges in duplex and stainless. Distributors in Lagos supply contractors across Nigeria and want broad stocks of Class 150 to 600. Nigerian imports need specific documents; tell us what your importer requires and the quote confirms the documents that ship with the goods.",
 ['Refining and fertiliser', 'Shipyards and dry docks', 'Industrial distributors'],
 ["Can you ship flanges to Apapa or Lekki port?", "Yes. Name the port, consignee and Incoterm; the quote confirms the shipping basis and the documents supplied."],
 ['Lagos'], ('16', 300), ('A105', 1500, 100),
 'Apapa, Tin Can Island or Lekki Deep Sea Port, Lagos (sea freight); Murtala Muhammed International Airport for air cargo'),

E('nigeria/warri', 'Warri', 'Nigeria', 'Delta State (Warri South)',
 "Flanges for Warri's refinery, steel and oil service bases: weld neck, blind and slip-on flanges to ASME B16.5, Class 150-1500, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to refinery, oil service and steel contractors in Warri, Delta State.",
 "Warri is a city in Delta State with 363,382 people in the urban area and 1,043,122 in the metro in 2016. Its seaport, at Ugbuwangue, is a cargo transfer point between the Niger River and the Atlantic and one of Nigeria's major seaports, run as Delta Ports. A refinery and petrochemical complex operates at Ekpan and Ubeji, most oil companies in Nigeria have offices nearby, and a steel company works in the Ovwian–Aladja area. A 275 km standard-gauge railway from the Ajaokuta steel mills to Warri port opened in September 2020.",
 "Refinery and petrochemical turnarounds bring lists of Class 300 to 1500 weld necks, blinds and ring-joint flanges in A105 and alloy grades. Oil service bases keep stocks for flowlines, manifolds and production facilities, often with ring-joint faces. The steel plant needs large-bore A105 on cooling water and furnace gas. Humid Niger Delta conditions call for capped, wrapped flanges if goods will be stored outdoors before installation; the quote confirms the protection.",
 ['Oil refining and petrochemicals', 'Oil service bases', 'Steel production'],
 ["Can you ship flanges to Warri port?", "Yes. Warri's Delta Ports handle imports for local companies. Name the consignee and Incoterm; the quote confirms the shipping basis."],
 ['Warri'], ('4', 900), ('A105', 900, 200),
 'Warri port (Delta Ports) (sea freight); Lagos or Port Harcourt airports for air cargo'),

E('nigeria/port-harcourt', 'Port Harcourt', 'Nigeria', 'Rivers State (state capital)',
 "Flanges for Port Harcourt's refineries, oil and gas projects: weld neck, blind and slip-on flanges to ASME B16.5, Class 150-2500, 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for oil and gas, refinery and fabrication contractors in Port Harcourt, Rivers State.",
 "Port Harcourt, the capital of Rivers State, was founded in 1912 and named after Lewis Harcourt, when a port was built on the Bonny River to export coal from Enugu over the Eastern Line railway. Nigeria's first crude oil was shipped through the city in 1958, and oil is still its main industry. Two refineries at Eleme, each of about 210,000 barrels a day, operate nearby, and Trans Amadi and Abuloma are the main industrial areas. The metro has about 3.6 million people. The city's seaports are Port Harcourt Wharf and the Federal Ocean Terminal at Onne.",
 "Oil and gas contractors here buy Class 600 to 2500 weld necks, blinds and ring-joint flanges for wellhead, flowline and processing work, along with stainless and duplex for produced water and chemical injection. Refinery overhauls at Eleme add long lists of A105 and alloy pieces. Fabrication yards in Trans Amadi order mixed quantities for skids and modules. State the line class, design temperature and facing, and the quote confirms each item.",
 ['Oil and gas production', 'Refining at Eleme', 'Fabrication yards'],
 ["Do you supply Class 2500 flanges for Port Harcourt oil and gas work?", "Yes, under ASME B16.5. Give the size, facing and grade; the quote confirms rating and documents."],
 ['Port Harcourt'], ('3', 2500), ('A105', 2500, 150),
 'Port Harcourt Wharf or Onne (sea freight); Port Harcourt International Airport for air cargo'),

# ---------------- Netherlands ----------------
E('netherlands/rotterdam', 'Rotterdam', 'Netherlands', 'South Holland',
 "Flanges for Rotterdam's petrochemical port and refineries: weld neck, blind and slip-on flanges to ASME B16.5, Class 150-2500, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to petrochemical, terminal and maintenance contractors in Rotterdam, Europe's largest seaport.",
 "Rotterdam, in South Holland, is the second-largest city in the Netherlands by population, with 673,804 residents on 1 January 2026, and the largest by area. The Port of Rotterdam is Europe's largest seaport; it handled 14.2 million TEU in 2025, 12th among the world's container ports, and petrochemical industry is its main activity alongside general cargo and transshipment. The Nieuwe Maas runs through the city, and the Maas and Rhine connect it to the hinterland. The city received its charter in 1340 and was almost destroyed in the 1940 bombing.",
 "Refineries, chemical plants and tank terminals in the port area order Class 150 to 2500 weld necks, blinds and ring-joint flanges in A105, alloy and stainless grades, often for turnarounds with fixed windows. Tank storage operators need loading arm and manifold flanges. Maintenance contractors want quick replacement of standard sizes. Include the line class and the inspection requirements; the quote lists certificates and any third-party inspection arrangements.",
 ['Petrochemicals and refining', 'Tank terminals', 'Maintenance contractors'],
 ["Can you supply turnaround flanges for Rotterdam plants?", "Yes. Send the full list with line classes and the required date; the quote states each item and whether the timing can be met."],
 ['Rotterdam'], ('20', 300), ('F316L', 600, 200),
 'Port of Rotterdam (sea freight); Amsterdam Airport Schiphol for air cargo'),

E('netherlands/amsterdam', 'Amsterdam', 'Netherlands', 'North Holland (national capital)',
 "Flanges for Amsterdam's port, data centres and buildings: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Request a quote.",
 "Remax Forge forges flanges in Mumbai for contractors, port operators and data centre builders in Amsterdam.",
 "Amsterdam is the capital and largest city of the Netherlands, in North Holland, with about 940,000 residents in 2026. It appears in a document of 1275, its stock exchange was founded in 1602, and it has more than 100 km of canals and about 1,200 bridges. The Port of Amsterdam, linked to the North Sea by the North Sea Canal, is the fourth-largest in Europe, and the Amsterdam–Rhine Canal, opened in 1952, is the main inland route to the Rhine basin. Finance, trade and technology are major sectors.",
 "Data centres around the city run large chilled-water loops on Class 150 A105 weld necks and blinds, and port terminals need fuel, firewater and hydraulic flanges. Building-services contractors working along the canals order smaller stainless pieces for water and heating. If goods continue by barge on the Amsterdam–Rhine Canal, tell us the final destination and the quote sets the basis.",
 ['Data centres', 'Port terminals', 'Building services'],
 ["Can you ship to the Port of Amsterdam?", "Yes. Name the consignee and Incoterm; the quote confirms the shipping basis and documents."],
 ['Amsterdam'], ('8', 150), ('F304', 300, 50),
 'Port of Amsterdam via the North Sea Canal (sea freight); Amsterdam Airport Schiphol for air cargo'),

E('netherlands/moerdijk', 'Moerdijk', 'Netherlands', 'North Brabant (municipality)',
 "Flanges for Moerdijk's industrial area and power plant: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Ask for a written quote.",
 "Remax Forge supplies forged flanges to chemical, power and logistics operators in Moerdijk, North Brabant.",
 "Moerdijk is a municipality in North Brabant formed by a merger in 1997 and named Moerdijk on 1 April 1998, with 38,467 residents in January 2026; Zevenbergen, its largest town, received city rights in 1427. The Moerdijk industrial area includes a large power plant and uses water transport with access to the North Sea, and road and rail bridges cross the Hollands Diep. A fire at a chemical processing firm on 5 January 2011 sent a toxic smoke cloud over the area. The railway from Dordrecht to Roosendaal runs through the municipality.",
 "Chemical plants on the industrial area need F316L and duplex weld necks for corrosive service, A105 on steam and utilities, and blinds for maintenance isolation. The power plant orders high-temperature weld necks for steam and feedwater. Firewater and safety systems on chemical sites use Class 150 and 300 flanges on these lines should be ordered with full certificates. Logistics companies with their own port need fuel and firewater flanges.",
 ['Chemical processing', 'Power generation', 'Water-borne logistics'],
 ["Can flanges reach Moerdijk by water?", "Yes. The industrial area has access to the North Sea, so goods can come by sea or barge from Rotterdam. The quote confirms the route."],
 ['Moerdijk'], ('10', 600), ('F316L', 300, 300),
 'Port of Moerdijk on the Hollands Diep (sea freight or barge via Rotterdam); Amsterdam Airport Schiphol for air cargo'),

# ---------------- Singapore ----------------
E('singapore/singapore', 'Singapore', 'Singapore', 'City-state',
 "Flanges for Singapore's marine, offshore and process industries: weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for traders, marine engineers and EPC contractors in Singapore.",
 "Singapore became a sovereign republic on 9 August 1965 and is an island city-state with about 6.1 million people in 2025 on 744.3 km² of land. The Port of Singapore is among the busiest in the world, and a new Tuas Port is being built by reclamation, due around 2040. Singapore has the world's largest bunkering port, and its economy has shifted toward high-tech manufacturing such as wafer fabrication. A carbon tax applies to firms emitting over 25,000 tonnes of CO2 a year.",
 "Singapore traders stock flanges for buyers across Southeast Asia, so they order broad size ranges in A105, F316L and duplex, Class 150 to 1500, with heat numbers clearly listed. Marine and offshore engineers need seawater and fuel flanges for vessel conversions and repairs. Wafer fabs use clean stainless on ultrapure water and process cooling. Bunker terminals order fuel transfer flanges. Re-exporters should note the final destination so the documents match.",
 ['Marine and offshore engineering', 'Trading and re-export', 'Semiconductor fabs'],
 ["Do you supply Singapore traders for re-export?", "Yes. Send the size and class list and the final destination; the quote confirms the documents and origin details supplied."],
 ['Singapore'], ('1-1/2', 600), ('duplex F51', 150, 200),
 'Port of Singapore (sea freight); Changi Airport for air cargo'),

E('singapore/jurong-island', 'Jurong Island', 'Singapore', 'West Region (Western Islands)',
 "Flanges for Jurong Island's refineries and petrochemical plants: weld neck, blind and slip-on flanges to ASME B16.5, Class 150-2500, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to refinery, petrochemical and maintenance contractors on Jurong Island, Singapore.",
 "Jurong Island was created by reclamation completed in 2009, giving over 3,500 ha, and opened on 14 October 2000; access has been restricted since 2001. Its refineries process about 1.5 million barrels of crude a day, placing Singapore among the world's top three refining centres, and many chemical firms operate there. The chemicals cluster produced 66.5 billion Singapore dollars of output in 2005, about 32% of manufacturing. Gas arrives by a 640 km undersea pipeline from the West Natuna field, cargo moves through jetties such as Sakra and Banyan, and the Jurong Rock Caverns store 1.47 million m³ of liquids. A 200 MW battery started in 2023.",
 "Refineries and crackers on the island need Class 300 to 2500 weld necks, blinds and ring-joint flanges in A105, alloy and stainless grades for hydrocarbon, hydrogen and steam service. Turnaround contractors ask for complete lists by unit, with tags. Because access is restricted, deliveries go to the contractor's laydown area with the right site passes; tell us the receiving party and the quote sets the delivery basis.",
 ['Refining', 'Petrochemicals and crackers', 'Turnaround contractors'],
 ["Can you deliver flanges onto Jurong Island?", "Deliveries are made to the receiving contractor, who arranges access to the restricted island. Name them on the enquiry; the quote sets the basis."],
 ['Jurong Island'], ('12', 1500), ('F316L', 900, 250),
 'Port of Singapore, then road to the island (sea freight); Changi Airport for air cargo'),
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
BAN = re.compile(r'aramco|bapco|\bPDO\b|galvanis|galvaniz|paint|coating|\bMOQ\b|minimum order|price|₹|\$|transit|ex-stock|24.48 h|API 6A|NORSOK|\bPED\b|ADNOC|orifice|puddle|EN 1092|45\+|\{P\}|\bKOC\b|\bKNPC\b|\bKPC\b|kuwait oil company|petroleum company|spectacle|stud bolt|pertamina|petronas|pemex|\bNNPC\b|petrovietnam|sasol|shell|exxon|s-oil|hyundai|dangote|cemex|unilever|airbus|samsung|\bLG\b', re.I)
assert len(B) == 44, len(B)  # PLAN.md says 41 but its per-country counts add up to 44
gen = [b['faq'][i][1] for b in B.values() for i in (1, 2)]
assert len(gen) == len(set(gen)), 'repeated generated FAQ'
for k, b in B.items():
    assert len(b['mt']) <= 60 and len(b['md']) <= 155, (k, len(b['mt']), len(b['md']))
    txt = ' '.join([b['md'], b['intro'], *b['p'], *b['ind'], *[x for f in b['faq'] for x in f], b['port']])
    assert not BAN.search(txt), (k, BAN.search(txt).group())
json.dump(B, open(os.path.join(H, 'x12.json'), 'w'), ensure_ascii=False, indent=1)
print(len(B))
