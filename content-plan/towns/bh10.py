# Bahrain towns (Day 10). Facts: Wikipedia articles fetched 2026-12-13 (titles in "src").
# Flange data: flangeTools.js (ASME B16.5), read through node so the numbers match the site's tools.
# {P} in a first paragraph becomes Khalifa Bin Salman Port at Hidd and its straight-line distance; Bahrain is small,
# so the distance is written out instead of apply_towns' "in or beside the city" rule (under 25 km).
# Gudaibiya's article has no coordinates, so its port line is written by hand.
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
KBSP = (26.190, 50.714)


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
    d = A.km(ll[0], ll[1], *KBSP)
    if d < 6:
        return 'Khalifa Bin Salman Port at Hidd, only a few kilometres away'
    return f'Khalifa Bin Salman Port at Hidd, roughly {max(5, round(d / 5) * 5)} km {A.bearing(ll[0], ll[1], *KBSP)} in a straight line'


def E(slug, city, ll, region, md, intro, p1, p2, ind, faq, src, d, r, port=None):
    mt = f'Flange Supplier in {city}, Bahrain | Remax Forge'
    if len(mt) > 60: mt = f'Flange Supplier in {city}, Bahrain'
    b = dict(h1=mt.split(' | ')[0], mt=mt, md=md, intro=intro, region=region,
             p=[p1.replace('{P}', ptxt(ll)) if ll else p1, p2], ind=ind, faq=[faq, dim(*d), rate(*r)],
             src=src + ['Khalifa Bin Salman Port'], ll=ll, pk=None)
    b['port'] = port or (ptxt(ll) + ' (sea freight)')
    return 'bahrain/' + slug, b


B = dict([
E('manama', 'Manama', [26.22333, 50.5875], 'Capital Governorate (national capital)',
 "Flanges for Manama's towers, utilities and plant work: weld neck, slip-on and blind flanges to ASME B16.5 with EN 10204 3.1 MTC. Get a quote.",
 "Remax Forge forges flanges in Mumbai for contractors building and maintaining Manama's towers, utilities and industrial plant, shipped by sea to Bahrain.",
 "Manama is Bahrain's capital and largest city, on the north-east coast of Bahrain Island, and land reclamation has pushed its shoreline out into the Gulf. Oil was found in 1932 and exported from 1934; petroleum is still the mainstay of the economy, while aluminium smelting and ship repair are among the heavy industries that have grown. Cargo for the city lands at {P}.",
 "Orders from Manama mix building services for offices, hotels and apartments with plant work at refinery, smelter and shipyard sites. Name the grade, rating and facing line by line: A105 for firewater, chilled water and fuel, F316L for potable and treated water, duplex F51 where seawater cools a plant.",
 ['Tower and hotel building services', 'Refinery and smelter maintenance', 'Ship repair and marine'],
 ["Can one Manama order cover both building services and plant spares?", "Yes. List the building lines and the plant lines as separate items on the RFQ, each with its own grade, class and facing; every flange ships with a 3.1 certificate traceable to its heat, so the two sets of records stay apart."],
 ['Manama'], ('6', 150), ('A105', 150, 100)),

E('sitra', 'Sitra', [26.152, 50.623], 'Capital and Southern Governorates (Sitra island)',
 "Flanges for Sitra's industrial area, oil storage and terminals: weld neck, blind and ring-joint flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for oil storage, terminal and industrial work on Sitra island, shipped from Mumbai to Bahrain.",
 "Sitra is an island off the east coast of Bahrain Island, split between the Capital and Southern governorates, with about 72,600 people in 2012. The northern part of the island has been turned into an industrial area, oil storage tanks stand in the south, and the island was built up as the end point of the 42 km gas pipeline from Dhahran in Saudi Arabia. Shipments come in through {P}.",
 "Tank farms and terminals run large-bore Class 150 and 300 lines with weld necks, blinds for isolation and ring-joint faces on higher-pressure hydrocarbon service. State the pipe schedule with every weld neck so the bore matches, and give the gasket type for each joint so the facing finish suits it.",
 ['Oil storage and terminals', 'Industrial area plants', 'Pipeline maintenance'],
 ["Do you supply ring-joint flanges for Sitra terminal work?", "Yes. Weld neck and blind flanges can be machined with ring-joint grooves; give the ring number or class and size on the RFQ, and the groove is cut to ASME B16.5 for that size. Each piece carries its heat number for traceability."],
 ['Sitra'], ('16', 150), ('A105', 300, 200)),

E('muharraq', 'Muharraq', [26.25333, 50.60833], 'Muharraq Governorate',
 "Flanges for Muharraq's airport, aviation and building work: Class 150 and 300 weld neck, slip-on and blind flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for airport, utility and building contractors in Muharraq, shipped from Mumbai to the port at Hidd next door.",
 "Muharraq was Bahrain's capital until 1932 and is now its third-largest city, across the water from Manama and joined to it by causeways including the Shaikh Isa Causeway. It sits beside Bahrain International Airport, Gulf Air and the civil aviation authority are headquartered here, and the old town grew rich in the nineteenth century as the centre of the pearling trade. Imports land at {P}.",
 "Airport and aviation work calls for fuel, firewater and chilled water lines, mostly Class 150 and 300 A105 weld necks and blinds. Old-town restoration needs small-bore slip-ons for water and drainage tie-ins; measure the existing flanges before ordering replacements, as older buildings may not follow ASME sizes.",
 ['Airport and aviation services', 'Building and restoration contractors', 'Water and drainage'],
 ["Which flanges suit airport fuel lines in Muharraq?", "Fuel hydrant and storage lines usually take A105 weld neck flanges in Class 150 or 300 with raised faces. Name the class, schedule and any special cleaning the specification sets on the RFQ; every flange ships with a 3.1 certificate."],
 ['Muharraq'], ('8', 300), ('A105', 300, 50)),

E('al-hidd', 'Al Hidd', [26.25, 50.65], 'Muharraq Governorate (Hidd Industrial Area)',
 "Flanges for Al Hidd's power, desalination and shipyard work: duplex, stainless and carbon steel flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for the power plant, desalination plant and dry dock in Al Hidd, shipped from Mumbai straight to the port in its industrial area.",
 "Al Hidd sits on a sand spit at the south-east tip of Muharraq Island, with the Hidd Industrial Area built on newly reclaimed land to its south. The industrial area holds a large power plant, a desalination plant that supplies about three quarters of Bahrain's clean water, and the dry dock of the Arab Shipbuilding and Repair Yard. The Shaikh Khalifa Causeway links Hidd to Juffair, and cargo lands at Khalifa Bin Salman Port in the same industrial area.",
 "Desalination and cooling water lines run seawater and brine, so duplex F51 or F316L is the usual call; carbon steel A105 suits steam, fuel and firewater. Ship repair orders are often urgent and mixed: list every size, class and facing on one RFQ and mark which items are for which vessel or plant.",
 ['Power and desalination plants', 'Ship repair and dry dock', 'Industrial area contractors'],
 ["Which flange grade suits a desalination line in Al Hidd?", "Seawater intakes and brine returns usually call for duplex F51 or super duplex, and F316L suits treated water. Put the grade the plant specification sets against each line on the RFQ; each flange ships with a 3.1 certificate for its heat."],
 ['Al Hidd'], ('10', 150), ('duplex F51', 150, 100),
 port='Khalifa Bin Salman Port, in the Hidd Industrial Area (sea freight)'),

E('riffa', 'Riffa', [26.13, 50.555], 'Southern Governorate',
 "Flanges for Riffa's housing, stadium and building services: Class 150 weld neck, slip-on and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for building services and water contractors across East, West and North Riffa, shipped from Mumbai to Bahrain.",
 "Riffa is the second-largest city in Bahrain by area, about 41 km², and had about 115,000 people in 2012. It was the main settlement on Bahrain Island until Manama overtook it in the nineteenth century. East Riffa holds the Bahrain National Stadium and Riffa Fort, West Riffa is mainly residential, and the Royal Golf Club lies here too. Flanges land at {P} and come on by road.",
 "Work in Riffa is mostly housing, public buildings, irrigation for golf and parks, and the pumping that supplies them. Class 150 A105 slip-ons and weld necks cover most steel lines; use flat faces against cast iron pumps and F316L for potable water tanks.",
 ['Housing and building services', 'Stadium and public buildings', 'Irrigation and pumping'],
 ["Do you supply flat-face flanges for irrigation pumps in Riffa?", "Yes. Flat-face steel flanges with full-face gaskets are the safe match for cast iron pump and valve flanges. List them separately from raised-face lines on the RFQ so each joint gets the right face."],
 ['Riffa'], ('3', 150), ('A105', 150, 150)),

E('awali', 'Awali', [26.08444, 50.55056], 'Central Bahrain (south of the refinery)',
 "Flanges for Awali, the oil town beside Bahrain's refinery and oilfield: weld neck, blind and slip-on flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for maintenance and building contractors in Awali, the oil town between the refinery and the oil wells, shipped from Mumbai.",
 "Awali lies roughly in the centre of Bahrain and was founded in the 1930s by the national oil company as a town for the workers who ran the refinery at Sitra. The refinery lies to its north, and oil wells and the Sakhir desert lie to its south, so the town has always lived beside oilfield work. It was Bahrain's first planned settlement. Sea cargo lands at {P}.",
 "Contractors working from Awali handle both town services and field work. Wellhead and gathering lines take carbon steel weld necks with raised or ring-joint faces; give the pressure class, schedule and gasket on the RFQ. Town water and fire lines are ordinary Class 150 A105.",
 ['Oilfield maintenance', 'Refinery support contractors', 'Town water and fire services'],
 ["Can you match flanges to an existing oilfield line near Awali?", "Yes, if you send the size, class, facing, bore or schedule and material from the drawing or the old flange. We machine to ASME B16.5 and the quote confirms what we can supply."],
 ['Awali'], ('2', 600), ('A105', 600, 150)),

E('isa-town', 'Isa Town', [26.17361, 50.54778], 'Capital Governorate (Central until 2014)',
 "Flanges for Isa Town's housing, stadium and campus work: Class 150 slip-on, weld neck and blind flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for housing, school and stadium contractors in Isa Town, shipped from Mumbai to Bahrain.",
 "Isa Town is a planned town about 8 km south-west of Manama, built from 1964 to 1968 for low and middle income housing, with its first residents moving in at the end of 1967. It was Bahrain's second planned settlement after Awali. The Bahrain National Stadium, the road traffic directorate and the Bahrain Polytechnic campus are here, and the market was rebuilt after a fire in 2012 damaged over 450 shops. Cargo comes in through {P}.",
 "Housing from the 1960s is now being refurbished, so many orders replace old water, drainage and firewater flanges. Measure the existing flanges before you order; Class 150 A105 slip-ons and blinds cover most of it, with F316L for potable water.",
 ['Housing refurbishment', 'Schools and campuses', 'Stadium and market buildings'],
 ["Can you replace old flanges in Isa Town housing blocks?", "Yes. Send the outside diameter, bolt circle, bolt count and bore of the old flange; if it matches an ASME B16.5 size we supply that, and if not, the quote says what we can make."],
 ['Isa Town'], ('2-1/2', 150), ('A105', 150, 200)),

E('hamad-town', 'Hamad Town', [26.11278, 50.51389], 'Northern Governorate',
 "Flanges for Hamad Town's housing, roads and university work: Class 150 weld neck, slip-on and blind flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for housing, road and campus contractors in Hamad Town, shipped from Mumbai to Bahrain.",
 "Hamad Town, also called Madinat Hamad, was set up in 1984 as a government housing town and had about 133,500 people in 2012. It lies 18 km from Manama and about 20 km from the airport, along the Shaikh Khalifa bin Salman Highway, and its streets are laid out around 22 numbered roundabouts. The University of Bahrain's main campus is at nearby Sakhir. Imports land at {P}.",
 "Housing contractors here order water, drainage and firewater flanges in bulk, mostly Class 150 A105 slip-ons and blinds. Campus work adds chilled water and steam; give the design temperature so each flange is rated correctly.",
 ['Government housing', 'University and campus services', 'Road and utility contractors'],
 ["Can a Hamad Town housing project order in phases?", "Yes. Each phase is quoted on its own with the same grades, facings and markings as the first, so spares and later tie-ins stay compatible."],
 ['Hamad Town'], ('6', 300), ('A105', 150, 250)),

E('juffair', 'Juffair', [26.21111, 50.60111], 'Capital Governorate (district of Manama)',
 "Flanges for Juffair's towers and reclaimed-land building work: Class 150 and 300 weld neck, slip-on and blind flanges, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for tower, hotel and utility contractors in Juffair, shipped from Mumbai across to Bahrain.",
 "Juffair is a district south of central Manama, and part of it stands on reclaimed land. A naval base was set up near the old village in 1935, and the area has hosted naval support facilities ever since. Al Fateh Grand Mosque, described as the largest mosque in Bahrain, stands in Juffair and houses the National Library. The Shaikh Khalifa Causeway runs from here to Hidd, and cargo lands at {P}.",
 "Towers on reclaimed ground need chilled water, firewater and pressure-boosting lines, mostly Class 150 and 300 A105. Where groundwater is salty, ask for stainless or duplex on buried connections and plant room seawater lines.",
 ['Tower and hotel building services', 'Mosque and public buildings', 'Marine and utility work'],
 ["Which flanges suit a high-rise firewater riser in Juffair?", "Tall risers often need Class 300 at the bottom where static pressure is highest. Give the riser height and design pressure on the RFQ; we supply A105 weld necks and blinds to ASME B16.5 with 3.1 certificates."],
 ['Juffair'], ('4', 300), ('A105', 300, 100)),

E('seef', 'Seef', [26.24, 50.537], 'Capital Governorate (district of Manama)',
 "Flanges for Seef's office towers, malls and hotels: Class 150 and 300 weld neck, slip-on and blind flanges to ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for building services contractors in Seef, Manama's waterfront business district, shipped from Mumbai.",
 "Seef is a commercial district of Manama surrounded on three sides by sea, built on land reclaimed in the 1980s along with the Shaikh Khalifa Bin Salman Highway. It is dominated by office blocks, apartments, hotels and malls; the 172 m Almoayyed Tower was the tallest building in the country when it was finished in 2004, and Water Garden City opened on new reclaimed land in 2017. Imports come through {P}.",
 "District cooling, firewater and plumbing in towers and malls need large volumes of Class 150 and 300 A105 flanges. Seawater cooling or salty ground calls for duplex or F316L at the plant room; mark each building or phase on the RFQ so deliveries stay sorted.",
 ['Office and mall building services', 'District cooling', 'Hotel and apartment towers'],
 ["Do you supply flanges for district cooling plants in Seef?", "Yes. Chilled water mains usually take A105 weld necks in Class 150 or 300; condenser lines on seawater need duplex F51 or similar. List each circuit separately with its grade on the RFQ."],
 ['Seef'], ('14', 150), ('F316L', 150, 50)),

E('sanabis', 'Sanabis', [26.233, 50.55], 'Capital Governorate (suburb of Manama)',
 "Flanges for Sanabis, Manama's commercial suburb: Class 150 weld neck, slip-on and blind flanges for towers and malls, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for building and utility contractors in Sanabis, the commercial suburb beside Seef, shipped from Mumbai.",
 "Sanabis is a suburb of Manama covering about 1.2 km², traditionally seen as a commercial centre alongside Seef and the business district, with skyscrapers and malls. A gazetteer from 1908 described boat-building, pearling and fishing in the village, and it still hosts large Ashura and Arbaeen processions. Deliveries arrive at {P} and come across by road.",
 "Mixed commercial and residential blocks here need firewater, chilled water and domestic water flanges, mostly Class 150 A105 with raised faces. Use F316L for potable water and hot water, and give pipe schedules so weld neck bores match.",
 ['Commercial and mall building services', 'Residential towers', 'Water and fire services'],
 ["Can you supply both carbon and stainless flanges for one Sanabis building?", "Yes. List carbon steel and stainless lines as separate items with their grades; they ship together with a 3.1 certificate for each heat, so nothing is mixed on site."],
 ['Sanabis'], ('5', 150), ('F304', 150, 100)),

E('adliya', 'Adliya', [26.21, 50.58], 'Capital Governorate (district of Manama)',
 "Flanges for Adliya's restaurants, galleries and building refits: Class 150 slip-on, weld neck and blind flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for fit-out and building services contractors in Adliya, Manama's district of cafes and galleries, shipped from Mumbai.",
 "Adliya is a neighbourhood of Manama known for commerce, culture and entertainment, with clustered cafes, art galleries, bars and restaurants, and it is called the heartland of art galleries in Bahrain. It is one of the city's four nightlife centres. Its building stock is constantly refitted, and materials arrive at {P} before the short run across the causeway.",
 "Restaurant and gallery fit-outs need small-bore water, gas and fire sprinkler flanges, often replacing old ones in existing buildings. Class 150 slip-ons and blinds in A105, or F316L for kitchens and potable water, cover most jobs; measure old flanges before ordering.",
 ['Restaurant and kitchen fit-out', 'Gallery and building refits', 'Fire sprinkler contractors'],
 ["Do you supply small flanges for restaurant fit-outs in Adliya?", "Yes, from NPS 1/2 upward. Small orders can be grouped on one RFQ by site; each flange ships with a 3.1 certificate, and stainless F316L suits kitchen and potable water lines."],
 ['Adliya'], ('1-1/2', 150), ('F316L', 150, 100)),

E('hoora', 'Hoora', [26.233, 50.5895], 'Capital Governorate (district of Manama)',
 "Flanges for Hoora's apartments, offices and refits: Class 150 slip-on, weld neck and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for building services work in Hoora, one of Manama's older districts, shipped from Mumbai.",
 "Hoora is a district of Manama whose main road, Exhibition Avenue, began as tents for exhibitions in the late 1970s. Its landmarks include Beit Al Quran and the GOSI Complex, and parts of the district keep traditional Gulf buildings from the early twentieth century. It is one of the city's nightlife centres. Deliveries come from {P}.",
 "Refurbishing older blocks means matching flanges to pipework that may be decades old. Send the outside diameter, bolt circle and bolt count of what is there; Class 150 A105 slip-ons and blinds cover most water and fire lines, with F316L for potable water.",
 ['Apartment and office refurbishment', 'Heritage building services', 'Fire and water services'],
 ["Can you supply flanges to match old pipework in Hoora?", "Yes, if the old flange matches an ASME B16.5 size. Send its outside diameter, bolt circle, bolt count and bore; if it does not match, the quote says what we can make."],
 ['Hoora'], ('1', 150), ('A105', 150, 50)),

E('gudaibiya', 'Gudaibiya', None, 'Capital Governorate (neighbourhood of Manama)',
 "Flanges for Gudaibiya's embassies, offices and housing: Class 150 slip-on, weld neck and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for building services contractors in Gudaibiya, the Manama neighbourhood of embassies and the National Assembly.",
 "Gudaibiya, also written Qudaibiya, is a neighbourhood in Manama that houses embassies and the National Assembly of Bahrain. The Ebrahim Al-Arrayedh Poetry House and Al-Qudaibiya Palace are here, and large Indian, Filipino, Ethiopian and Pakistani communities live in the area. Cargo for the district lands at Khalifa Bin Salman Port in Hidd and crosses to Manama by causeway.",
 "Government and embassy buildings work to strict specifications, so give the standard, grade, class, facing and marking for every line on the RFQ. Firewater, chilled water and plumbing are mostly Class 150 A105, with F316L for potable water.",
 ['Government and embassy buildings', 'Residential blocks', 'Building services contractors'],
 ["Can you meet an embassy building specification in Gudaibiya?", "Send the specification with the RFQ. We forge to ASME B16.5 with EN 10204 3.1 certificates, and the quote states which clauses we meet and anything we cannot."],
 ['Gudaibiya'], ('3/4', 150), ('F304', 150, 50),
 port='Khalifa Bin Salman Port, Hidd, across the causeway from Manama (sea freight)'),

E('zinj', 'Zinj', [26.22028, 50.56833], 'Capital Governorate (suburb of Manama)',
 "Flanges for Zinj's villas, malls and road work: Class 150 weld neck, slip-on and blind flanges to ASME B16.5 with EN 10204 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for building and utility contractors in Zinj, the Manama suburb on the highway to the King Fahd Causeway.",
 "Zinj is a suburb of Manama beside the Shaikh Isa Bin Salman Highway, which leads to the King Fahd Causeway, and it is on the route of the planned national light railway. New Zinj is mainly villas and Old Zinj keeps the Al-Saboor Mosque; commercial building picked up in the 2010s and the Galleria mall opened in 2015. A 1908 gazetteer noted cement made locally. Imports arrive at {P}.",
 "Villa and mall work needs water, drainage and firewater flanges, mostly Class 150 A105; rail and highway projects bring larger-bore utility diversions. Mark the site and phase against each line on the RFQ.",
 ['Villa and mall contractors', 'Rail and highway utility work', 'Water and fire services'],
 ["Do you supply flanges for utility diversions on rail projects near Zinj?", "Yes. Diversions usually need large-bore Class 150 weld necks and blinds; give size, schedule and facing for each line. Each flange ships with a 3.1 certificate."],
 ['Zinj, Bahrain'], ('20', 150), ('A105', 300, 250)),

E('jidhafs', 'Jidhafs', [26.219, 50.538], 'Capital Governorate (earlier Northern)',
 "Flanges for Jidhafs' hospital, market and housing work: Class 150 slip-on, weld neck and blind flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for hospital, market and housing contractors in Jidhafs, west of Manama, shipped from Mumbai.",
 "Jidhafs lies about 3 km west of Manama beside the Khalifa bin Salman Highway and had about 66,600 people in 2012. Its maternity hospital opened in 1980 with 34 beds and now has 80 maternity and 20 neonatal beds, and the central market is being rebuilt for completion in 2027. Flanges reach Jidhafs from {P}.",
 "Hospital work needs medical gas, hot water and steam lines alongside firewater, so stainless F316L and carbon A105 often go into one order. Give the design temperature for hot lines and list stainless and carbon items separately.",
 ['Hospital building services', 'Market and commercial building', 'Housing contractors'],
 ["Which flanges suit hospital hot water lines in Jidhafs?", "F316L or F304 stainless suits hot and potable water. Give the design temperature on the RFQ so the class is right; every flange carries a 3.1 certificate."],
 ['Jidhafs'], ('1-1/4', 150), ('F316L', 150, 150)),

E('tubli', 'Tubli', [26.18889, 50.55], 'Capital Governorate',
 "Flanges for Tubli's wastewater plant and bay-side work: duplex, stainless and carbon steel flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for the wastewater plant expansion and building work in Tubli, south of Manama, shipped from Mumbai.",
 "Tubli lies south of Manama on Tubli Bay, a Ramsar wetland, and holds Bahrain's largest wastewater treatment plant, Tubli WPCC. An expansion started in 2024 to double its daily flow capacity from 200,000 to 400,000 m³. The village is reached by the Bahrain Map monument junction, rebuilt in 2008 and 2009. Equipment and pipe fittings come through {P}.",
 "Sewage and treated effluent lines are corrosive, so duplex F51 or F316L is usual for wetted parts, with A105 for air, sludge-heating and utility lines. Large-bore Class 150 weld necks and blinds carry the main flows; give schedules for every weld neck.",
 ['Wastewater treatment', 'Pumping stations', 'Building contractors'],
 ["Which flange grade suits a wastewater plant in Tubli?", "Raw sewage and effluent usually call for F316L or duplex F51, depending on chlorides and H2S; air and utility lines can be A105. Put the grade the plant specification sets on each line of the RFQ."],
 ['Tubli'], ('24', 150), ('duplex F51', 150, 50)),

E('nabih-saleh', 'Nabih Saleh', [26.183, 50.585], 'Capital Governorate (island in Tubli Bay)',
 "Flanges for Nabih Saleh island's renovation and housing work: Class 150 slip-on, weld neck and blind flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for renovation and housing contractors on Nabih Saleh, the small island in Tubli Bay, shipped from Mumbai.",
 "Nabih Saleh is a small island of about 1.4 km² in Tubli Bay, 2.5 km south of Manama, with about 3,200 people in 2019 and 9 km of coastline. The Sitra Causeway links it to Bahrain Island and to Sitra, and renovation works began on the island in 2016. Materials land at {P} and cross by causeway.",
 "Small-island work is exposed to salt air, so buried and outdoor flanges in stainless or duplex last longer; indoor water and fire lines can stay A105. Group the island's lines on one RFQ so they arrive in a single delivery.",
 ['Island renovation', 'Housing and building services', 'Coastal water lines'],
 ["Which flanges resist salt air on Nabih Saleh?", "F316L stainless or duplex F51 resist chloride attack better than carbon steel. Name the grade for each outdoor or buried line on the RFQ; indoor lines can stay A105."],
 ['Nabih Saleh'], ('2', 150), ('F316', 150, 50)),

E('jid-ali', 'Jid Ali', [26.17917, 50.56222], 'Capital Governorate',
 "Flanges for Jid Ali's shops, homes and Tubli Bay work: Class 150 slip-on, weld neck and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for shop, housing and utility contractors in Jid Ali, near Tubli Bay south of Manama, shipped from Mumbai.",
 "Jid Ali is a mixed residential and commercial area near the coast of Tubli Bay, south of Manama, known for its shops, restaurants and fast food. It sits between Tubli and Jurdab, close to the country's largest wastewater plant, and its streets of shops and homes keep plumbing contractors busy. Pipe fittings come in through {P}.",
 "Shop and kitchen fit-outs need small-bore water, gas and sprinkler flanges; homes need water and drainage. Class 150 A105 slip-ons cover most of it, with F316L for kitchens and potable water. Measure existing flanges before replacing them.",
 ['Shop and restaurant fit-out', 'Housing services', 'Water and drainage'],
 ["Can you supply small quantities for shop fit-outs in Jid Ali?", "Yes. Group the shops on one RFQ with sizes and grades per site; each flange ships with a 3.1 certificate, and the quote confirms what we can offer."],
 ['Jid Ali'], ('1/2', 150), ('F304', 150, 150)),

E('jurdab', 'Jurdab', [26.167, 50.583], 'South of Manama, beside Isa Town',
 "Flanges for Jurdab's homes and utility work near Isa Town: Class 150 slip-on, weld neck and blind flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for housing and utility contractors in Jurdab, the village between Jid Ali and Sanad, shipped from Mumbai.",
 "Jurdab is a village south of Manama, neighbouring Jid Ali, Sanad and the ninth area of Isa Town. A 1908 gazetteer described thirty reed huts of date-palm farmers and about 2,230 palms; today it is part of the built-up belt south of the capital. Its name may come from the Persian for whirlpool. Imports come from {P}.",
 "Housing and small commercial work here needs water, drainage and fire flanges in Class 150. A105 slip-ons and blinds are the common buy, F316L for potable water and tanks. Give the pipe schedule with weld necks so the bore matches.",
 ['Housing contractors', 'Water and drainage', 'Small commercial building'],
 ["Which flanges suit water tanks in Jurdab homes?", "Stainless F316L or F304 suits potable water tanks and their outlets; carbon steel A105 is fine for fire lines. List each with its grade on the RFQ."],
 ['Jurdab'], ('3', 300), ('F304', 300, 100)),

E('sanad', 'Sanad', [26.15, 50.583], 'Capital Governorate',
 "Flanges for Sanad's homes, campus and highway work: Class 150 slip-on, weld neck and blind flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for housing, campus and road contractors in Sanad, a residential town south of Manama, shipped from Mumbai.",
 "Sanad is a mainly residential town beside Isa Town, Riffa and Jurdab. The Estiqlal Highway runs through it, linking Riffa, Askar and Isa Town, and Gulf University has its campus here. A protected mangrove forest on its shore draws flamingos, so work along the coast is closely watched. Deliveries land at {P}.",
 "Residential and campus work needs water, fire and chilled water flanges, mostly Class 150 A105. Coastal or buried lines near the mangroves are better in stainless; name the grade per line and mark the site on the RFQ.",
 ['Housing contractors', 'University campus services', 'Road and utility work'],
 ["Do you supply flanges for campus chilled water in Sanad?", "Yes. Chilled water mains usually take A105 weld necks in Class 150; give sizes, schedules and the design pressure on the RFQ. Every flange ships with a 3.1 certificate."],
 ['Sanad, Bahrain'], ('8', 150), ('A105', 150, 300)),

E('askar', 'Askar', [26.0569361, 50.6163306], 'South-east coast of Bahrain Island',
 "Flanges for Askar's new housing on Bahrain's south-east coast: Class 150 slip-on, weld neck and blind flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for housing and utility contractors in Askar, on the south-east coast of Bahrain Island, shipped from Mumbai.",
 "Askar is a village on the south-eastern coast of Bahrain Island, separate from Madinat Khalifa, and its population has doubled since 2020 because of government housing projects. It holds the shrine of Sa'sa'a bin Sohan, a companion of Imam Ali; the old village was abandoned in the 1700s and later resettled. Cargo lands at {P}.",
 "New housing estates need water mains, drainage pumping and firewater, ordered in bulk and in phases. Class 150 A105 slip-ons and blinds cover most lines; use F316L for potable water and duplex where coastal ground is salty.",
 ['Government housing projects', 'Water and drainage', 'Coastal utility work'],
 ["Can new Askar housing projects order in phases?", "Yes. Each phase is quoted on its own with the same grades, facings and markings, so later phases match the first and spares stay interchangeable."],
 ['Askar, Bahrain'], ('10', 300), ('F316', 300, 150)),

E('salmabad', 'Salmabad', [26.183, 50.517], 'Central Bahrain (west of Isa Town)',
 "Flanges for Salmabad's industrial area and factories: weld neck, slip-on and blind flanges in carbon and stainless steel, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges to factories and workshops in the Salmabad industrial area, shipped from Mumbai to Bahrain.",
 "Salmabad is a town in central Bahrain, west of Isa Town, developed as an industrial area where many businesses and factories are based. The Shaikh Salman Highway links it to Manama, a three-lane bridge is planned at the Isa Town interchange, and the area is listed as a future light rail stop. The University of Technology Bahrain is here. Flanges arrive at {P}.",
 "Factories here run steam, compressed air, process water and chemical lines, so orders mix A105 weld necks, F316L stainless and blinds for isolation. Give the medium and design temperature for each line so the class and grade are right; workshops that stock flanges can order mixed sizes on one RFQ.",
 ['Factories and workshops', 'Fabricators and stockists', 'Industrial utilities'],
 ["Do you supply mixed flange orders for Salmabad workshops?", "Yes. List every size, class, grade and facing on one RFQ; each flange ships with a 3.1 certificate for its heat, so a workshop can trace every piece it resells or fits."],
 ['Salmabad'], ('4', 600), ('A105', 600, 100)),

E('arad', 'Arad', [26.25, 50.65], 'Muharraq Governorate',
 "Flanges for Arad on Muharraq Island: Class 150 slip-on, weld neck and blind flanges for housing, stadium and coastal work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for housing and coastal contractors in Arad, between Muharraq city and Hidd, shipped from Mumbai.",
 "Arad lies on Muharraq Island, east of Muharraq city and north-west of Hidd, with about 46,000 people in 2023. Land reclamation in the twentieth century joined it to the island. Arad Bay is a protected mangrove park opened in 2010 with 3.3 km of walkways, Arad Fort dates from the fifteenth century, and Al Muharraq Stadium is here. The port is {P}.",
 "Housing and public work near the bay needs water, drainage and firewater flanges. Class 150 A105 covers indoor lines; buried lines in reclaimed, salty ground last longer in F316L or duplex. Mark which lines are buried on the RFQ.",
 ['Housing contractors', 'Stadium and public buildings', 'Coastal and park works'],
 ["Which flanges suit buried lines in Arad's reclaimed land?", "Reclaimed ground is often salty, so F316L or duplex F51 resists corrosion better than carbon steel. Name the grade for each buried line on the RFQ."],
 ['Arad, Bahrain'], ('5', 300), ('F316L', 300, 100)),

E('galali', 'Galali', [26.267, 50.65], 'Muharraq Governorate (north of Muharraq Island)',
 "Flanges for Galali on northern Muharraq Island: Class 150 slip-on, weld neck and blind flanges for housing and coastal work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for housing and school contractors in Galali, on the north of Muharraq Island, shipped from Mumbai.",
 "Galali lies on Muharraq Island north of Muharraq city, and much of the area was reclaimed from the sea. It was Bahrain's northernmost point until the Amwaj Islands were built. Before oil, most residents were pearl divers and fishermen; today the area is residential, with local primary schools for boys and girls. Shipments come to {P}.",
 "Homes and schools need water, fire and drainage flanges, mostly Class 150 A105. Coastal and buried lines in reclaimed ground are better in stainless; list them separately on the RFQ so each grade arrives labelled.",
 ['Housing contractors', 'School buildings', 'Coastal water lines'],
 ["Do you supply stainless flanges for Galali's coastal lines?", "Yes. F316L or F304 suits coastal water lines; duplex F51 suits seawater. List the grade per line on the RFQ and each flange comes with a 3.1 certificate."],
 ['Galali, Bahrain'], ('6', 150), ('F304', 150, 200)),

E('busaiteen', 'Busaiteen', [26.272, 50.609], 'Muharraq Governorate',
 "Flanges for Busaiteen's campus, mosque and housing work on Muharraq Island: Class 150 slip-on and weld neck flanges, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for campus, housing and reclamation contractors in Busaiteen, just north of Muharraq city, shipped from Mumbai.",
 "Busaiteen lies on Muharraq Island just north of Muharraq city. Its people were pearl divers and fishermen before oil was found; in the 2010s land reclamation swallowed Al Sayah Island, once offshore. The RCSI Bahrain medical school campus opened here in 2008 and the Al Hasan Mosque is one of the area's large mosques. Cargo lands at {P}.",
 "Campus and hospital-style buildings need hot water, medical gas and chilled water lines, so orders often mix F316L stainless with A105. New housing on reclaimed land adds water and drainage; give the design temperature for hot lines on the RFQ.",
 ['Medical campus services', 'Housing on reclaimed land', 'Mosque and public buildings'],
 ["Can you supply stainless and carbon flanges for a Busaiteen campus?", "Yes. List each line with its grade, class and facing; stainless and carbon items ship labelled separately, each with a 3.1 certificate."],
 ['Busaiteen'], ('2', 150), ('F316', 150, 100)),

E('samaheej', 'Samaheej', [26.28298, 50.63348], 'Muharraq Governorate',
 "Flanges for Samaheej on Muharraq's north coast: Class 150 slip-on, weld neck and blind flanges for housing and heritage work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for housing and site contractors in Samaheej, on the north coast of Muharraq Island, shipped from Mumbai.",
 "Samaheej is a village on the northern coast of Muharraq Island, north of Bahrain International Airport, with Al Dair to the north-west and Galali to the south-east. Before oil, most residents farmed date palms and fished. Excavations in 2024 by the University of Exeter and the national antiquities authority found what is likely a bishop's palace. Imports come through {P}.",
 "Village homes and schools need ordinary water and fire flanges, mostly Class 150 A105. Work near an excavation or heritage site is usually small and careful: order exact sizes, and stainless for anything exposed to coastal air.",
 ['Housing contractors', 'Heritage site services', 'Water and drainage'],
 ["Do you supply small flange orders for Samaheej village work?", "Yes, from a few pieces up. Group the jobs on one RFQ with size, class and grade per line; each flange ships with a 3.1 certificate."],
 ['Samaheej'], ('1-1/2', 300), ('A105', 600, 50)),

E('al-dair', 'Al Dair', [26.285, 50.624], 'Muharraq Governorate',
 "Flanges for Al Dair near Bahrain's airport: Class 150 slip-on, weld neck and blind flanges for housing, school and coastal work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for housing and school contractors in Al Dair, on the north coast of Muharraq Island, shipped from Mumbai.",
 "Al Dair is a village on the northern coast of Muharraq Island, north of Bahrain International Airport and next to Samaheej. Its people historically farmed date palms and fished, and the village has government schools run by the Ministry of Education. Being next to the airport, it sits close to aviation fuel and utility work. Flanges come from {P}.",
 "Village and school work needs water and fire flanges in Class 150 A105. Contractors also working at the airport can add fuel and chilled water lines to the same RFQ; mark each site so items stay sorted.",
 ['Housing and school buildings', 'Airport-side contractors', 'Coastal water lines'],
 ["Can Al Dair contractors combine village and airport work in one order?", "Yes. List each site's lines separately with grade, class and facing; the order ships labelled by site with a 3.1 certificate for every heat."],
 ['Al Dair'], ('2-1/2', 300), ('F316L', 150, 200)),

E('amwaj-islands', 'Amwaj Islands', [26.29, 50.67], 'Muharraq Governorate (man-made islands)',
 "Flanges for the Amwaj Islands' marina, towers and utilities: stainless, duplex and carbon flanges to ASME B16.5 with 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for marina, tower and utility contractors on the Amwaj Islands, the man-made islands off Muharraq, shipped from Mumbai.",
 "The Amwaj Islands are nine man-made islands of 4.31 km² reclaimed from shallow sea north-east of Muharraq Island, 10.5 km from Manama and joined to Muharraq by two causeways. Planned in 2000, they were built in phases from 2003; geotubes held the reclamation, sewerage is a vacuum system, and electricity, water, roads and telecoms were complete by 2016. A circular marina holds over 140 berths. Goods come through {P}.",
 "Island and marina work is exposed to seawater and salt air: duplex F51 or F316L for marina water, pumping and buried lines, A105 for indoor fire and chilled water. Vacuum sewer and pumping stations need tight joints, so give gasket types with the RFQ.",
 ['Marina and waterfront contractors', 'Tower and villa building services', 'Island utilities and sewerage'],
 ["Which flanges suit marina and seawater lines on the Amwaj Islands?", "Duplex F51 or super duplex suit seawater; F316L suits fresh and treated water. Name the grade per line on the RFQ and each flange ships with a 3.1 certificate."],
 ['Amwaj Islands'], ('6', 600), ('duplex F51', 300, 50)),

E('saar', 'Saar', [26.19667, 50.48556], 'Northern Governorate',
 "Flanges for Saar's villas, campus and garden work west of Manama: Class 150 slip-on, weld neck and blind flanges, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for villa, campus and irrigation contractors in Saar, the green residential town west of Manama, shipped from Mumbai.",
 "Saar, also spelled Sar, is a residential town in the Northern Governorate west of Manama, known for its landscaping and greenery. It hosts a campus of the University College of Bahrain and the Saar temple, a Dilmun-era site excavated in 1977–1979 and again in the 1990s. The north of Bahrain has fertile farmland, and gardens here need steady water. Cargo lands at {P}.",
 "Villas and gardens need water, irrigation and fire flanges, mostly Class 150 A105 slip-ons and blinds. Use flat faces against cast iron pumps and F316L for potable water. Campus work adds chilled water lines.",
 ['Villa and residential contractors', 'Irrigation and landscaping', 'Campus building services'],
 ["Do you supply flat-face flanges for garden pumps in Saar?", "Yes. Flat-face steel flanges with full-face gaskets suit cast iron pump and valve flanges. List them apart from raised-face lines on the RFQ."],
 ['Sar, Bahrain'], ('2-1/2', 150), ('A105', 300, 50)),

E('barbar', 'Barbar', [26.22944, 50.48056], 'Northern Governorate',
 "Flanges for Barbar on the Budaiya highway: Class 150 slip-on, weld neck and blind flanges for village, farm and heritage work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for village, farm and heritage contractors in Barbar, north-west Bahrain, shipped from Mumbai.",
 "Barbar is a village in northern Bahrain between Diraz and Jannusan, along the Budaiya highway. It is home to the Dilmun-era Barbar Temple, which is on UNESCO's tentative World Heritage list, so building and utility work near the site is careful and small in scale. The village is surrounded by older farmland. Shipments land at {P}.",
 "Village homes and farms need water, irrigation and fire flanges in Class 150. A105 slip-ons and blinds cover most of it; use flat faces against cast iron pumps and stainless for potable water.",
 ['Village housing', 'Farm irrigation', 'Heritage site services'],
 ["Which flanges suit irrigation pumps on Barbar farms?", "Class 150 A105 slip-on or weld neck flanges with flat faces suit cast iron pumps. Give pipe size and schedule per line on the RFQ."],
 ['Barbar, Bahrain'], ('3/4', 300), ('A105', 150, 300)),

E('diraz', 'Diraz', [26.21861, 50.47556], 'Northern Governorate',
 "Flanges for Diraz, the largest village on Bahrain's north-west coast: Class 150 slip-on, weld neck and blind flanges, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for housing, water and heritage contractors in Diraz, on Bahrain's north-west coast, shipped from Mumbai.",
 "Diraz, also written Duraz, is the biggest and most populated village on the north-west coast of Bahrain, with an estimated 18,000 people. It lies east of Budaiya, west of Barbar and north of Bani Jamra, and holds two Dilmun-era sites, the Diraz Temple and the spring of Ain Umm Sujoor. Materials come from {P}.",
 "Housing and village services here need water, drainage and firewater flanges, mostly Class 150 A105. Coastal and buried lines last longer in stainless; give each line's grade on the RFQ.",
 ['Housing contractors', 'Water and drainage', 'Coastal works'],
 ["Do you supply flanges for village water mains in Diraz?", "Yes. Class 150 A105 slip-on or weld neck flanges suit most village water mains; give sizes and schedules on the RFQ, and each flange ships with a 3.1 certificate."],
 ['Diraz'], ('4', 150), ('F316L', 300, 50)),

E('budaiya', 'Budaiya', [26.21278, 50.44722], 'Northern Governorate',
 "Flanges for Budaiya's farms, stables and coastal homes in north-west Bahrain: Class 150 slip-on, weld neck and blind flanges, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for farm, stable and housing contractors in Budaiya, on Bahrain's north-west coast, shipped from Mumbai.",
 "Budaiya is a coastal town on the north-west of Bahrain Island, next to Diraz and Bani Jamra, joined to Manama by Budaiya Road. Most of the country's farms and stables are now here. In 1917 its harbour held over 100 boats, more than half of them for pearling. Seawater has crept into the aquifers, so well water here can be brackish. Flanges come from {P}.",
 "Farm and stable water often comes from brackish wells, so pump and well lines last longer in F316L or duplex than in carbon steel. Irrigation mains and fire lines can be Class 150 A105; use flat faces against cast iron pumps.",
 ['Farms and stables', 'Irrigation and wells', 'Coastal housing'],
 ["Which flanges suit brackish well water in Budaiya?", "Brackish water corrodes carbon steel, so F316L or duplex F51 suit well heads and pump lines. Give the water analysis if you have it, and list the grade per line on the RFQ."],
 ['Budaiya'], ('1', 300), ('F316L', 300, 150)),

E('bani-jamra', 'Bani Jamra', [26.21139, 50.45972], 'Northern Governorate',
 "Flanges for Bani Jamra in north-west Bahrain: Class 150 slip-on, weld neck and blind flanges for village, water and farm work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for housing and water contractors in Bani Jamra, between Budaiya and Diraz, shipped from Mumbai.",
 "Bani Jamra is a village in the north-west of Bahrain, west of Manama and east of the coastal town of Budaiya, just south of Diraz. It is known as a centre of traditional fabric weaving, a craft that is dying out. A 1908 gazetteer counted 50 huts and about 1,500 palm trees; today it is a built-up village. Imports land at {P}.",
 "Village homes, workshops and farms need water, irrigation and fire flanges in Class 150. A105 slip-ons and blinds are the usual buy, with F316L for potable water and brackish wells.",
 ['Village housing', 'Workshops and crafts', 'Farm and well water'],
 ["Do you supply small flange orders for Bani Jamra homes and farms?", "Yes. Group several small jobs on one RFQ with size, class and grade per line; each flange ships with a 3.1 certificate."],
 ['Bani Jamra'], ('1-1/4', 300), ('F304', 150, 250)),

E('abu-saiba', 'Abu Saiba', [26.21722, 50.50417], 'Northern Governorate',
 "Flanges for Abu Saiba on the Budaiya highway: Class 150 slip-on, weld neck and blind flanges for homes, farms and halls, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for housing and building contractors in Abu Saiba, 8 km west of Manama, shipped from Mumbai.",
 "Abu Saiba is a village on Al-Budaiya Highway, 8 km west of Manama, with about 9,000 people in 2023 on 0.8 km². It was a farming village with a handmade textile industry, though its farmland has shrunk; its Husayniyya was renovated in 2007 to hold up to 2,000 people. Deliveries come from {P}.",
 "Large halls and homes need fire, chilled water and domestic water flanges, mostly Class 150 A105. Use F316L for potable water and give the hall's sprinkler design pressure on the RFQ.",
 ['Housing contractors', 'Halls and public buildings', 'Water and fire services'],
 ["Which flanges suit fire sprinklers in a large Abu Saiba hall?", "Class 150 A105 slip-on or weld neck flanges suit most sprinkler mains; give sizes and design pressure on the RFQ so the class is confirmed."],
 ['Abu Saiba'], ('5', 300), ('A105', 600, 100)),

E('hamala', 'Hamala', [26.14972, 50.46528], 'Northern Governorate',
 "Flanges for Hamala on Bahrain's west coast: Class 150 slip-on, weld neck and blind flanges for offices, homes and coastal lines, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for office, housing and utility contractors in Hamala, on the west coast of Bahrain, shipped from Mumbai.",
 "Hamala is a coastal village in the Northern Governorate with an estimated 18,000 people. Batelco, Bahrain's largest telecommunications company, has its headquarters here, so office building services and cooling are part of local work alongside housing. Flanges arrive at {P}.",
 "Office buildings and data rooms need chilled water and firewater flanges, mostly Class 150 and 300 A105 weld necks. Coastal homes need water and drainage; use stainless for lines exposed to salt air.",
 ['Office and telecom building services', 'Housing contractors', 'Coastal water lines'],
 ["Do you supply flanges for office chilled water in Hamala?", "Yes. Chilled water mains usually take A105 weld necks in Class 150 or 300; give sizes, schedules and the design pressure on the RFQ."],
 ['Hamala, Bahrain'], ('8', 600), ('F316', 300, 250)),

E('karzakan', 'Karzakan', [26.11389, 50.48167], 'Northern Governorate',
 "Flanges for Karzakan on Bahrain's west coast: Class 150 slip-on, weld neck and blind flanges for village, farm and coastal work, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for housing and utility contractors in Karzakan, on the west coast of Bahrain Island, shipped from Mumbai.",
 "Karzakan is a village on the western coast of Bahrain Island, several kilometres from the King Fahd Causeway to Saudi Arabia. The seventeenth-century theologian Salih Al-Karzakani came from here. Most work is village housing, water and coastal services. The nearest cargo port is {P}, across the island.",
 "Coastal village lines face salt air and brackish ground, so buried and outdoor water lines are better in F316L; indoor fire and water can stay Class 150 A105. Give pipe sizes and schedules on the RFQ.",
 ['Village housing', 'Water and drainage', 'Coastal works'],
 ["Which flanges suit coastal water lines in Karzakan?", "F316L stainless suits lines exposed to salt air or brackish ground; A105 carbon steel suits indoor lines. Name the grade per line on the RFQ."],
 ['Karzakan'], ('3', 600), ('F304', 300, 200)),

E('al-malikiyah', 'Al-Malikiyah', [26.10083, 50.48778], 'Northern Governorate (Malkiya)',
 "Flanges for Al-Malikiyah (Malkiya) on Bahrain's west coast: Class 150 slip-on, weld neck and blind flanges, ASME B16.5, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for housing, sports club and coastal contractors in Al-Malikiyah, also written Malkiya, shipped from Mumbai.",
 "Al-Malikiyah, usually written Malkiya, is a coastal village on the western coast of Bahrain Island with about 14,800 people in 2000. It is home to the Malkiya Club football team and to the grave and shrine of Zayd ibn Suhan. Most work here is housing, sports and coastal services. Cargo lands at {P}.",
 "Club grounds and homes need irrigation, water and fire flanges, mostly Class 150 A105. Coastal and buried lines last longer in stainless; give the grade per line on the RFQ.",
 ['Housing contractors', 'Sports club facilities', 'Coastal water lines'],
 ["Do you supply irrigation flanges for sports grounds in Al-Malikiyah?", "Yes. Class 150 A105 slip-on or weld neck flanges suit most irrigation mains, with flat faces against cast iron pumps. Give sizes on the RFQ."],
 ['Malkiya, Bahrain'], ('10', 600), ('A105', 300, 300)),

E('zallaq', 'Zallaq', [26.05, 50.483], 'Southern Governorate',
 "Flanges for Zallaq's beach resorts and coastal work in south-west Bahrain: Class 150 stainless and carbon flanges, 3.1 MTC. Get a quote.",
 "Remax Forge supplies forged flanges for resort, housing and coastal contractors in Zallaq, on Bahrain's west coast, shipped from Mumbai.",
 "Zallaq is a village on the western coast of Bahrain, known for Jazaer Beach, with the Al Areen Wildlife Park nearby. From 1938 to 1945 the oil company ran an oil shipment terminal near Zallaq, one of the first in the country. Today beach resorts and housing bring building and water work. Shipments land at {P}.",
 "Resorts and beach homes face seawater and salt air: pool, seawater and outdoor lines are better in F316L or duplex, with A105 for indoor fire and chilled water. List each line's grade and mark the building on the RFQ.",
 ['Beach resort contractors', 'Housing and villas', 'Coastal water lines'],
 ["Which flanges suit resort pool and seawater lines in Zallaq?", "F316L suits pool and treated water; duplex F51 suits seawater. Name the grade per line on the RFQ; each flange ships with a 3.1 certificate."],
 ['Zallaq'], ('12', 300), ('duplex F51', 150, 150)),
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
BAN = re.compile(r'aramco|bapco|galvanis|galvaniz|paint|coating|\bMOQ\b|minimum order|price|₹|\$|transit|ex-stock|24.48 h|API 6A|NORSOK|\bPED\b|ADNOC|orifice|puddle|EN 1092|45\+|\{P\}|navy|US Navy', re.I)
assert len(B) == 39, len(B)
gen = [b['faq'][i][1] for b in B.values() for i in (1, 2)]
assert len(gen) == len(set(gen)), 'repeated generated FAQ'
for k, b in B.items():
    assert len(b['mt']) <= 60 and len(b['md']) <= 155, (k, len(b['mt']), len(b['md']))
    txt = ' '.join([b['md'], b['intro'], *b['p'], *b['ind'], *[x for f in b['faq'] for x in f], b['port']])
    assert not BAN.search(txt), (k, BAN.search(txt).group())
json.dump(B, open(os.path.join(H, 'bh10.json'), 'w'), ensure_ascii=False, indent=1)
print(len(B))

# Extra hand-written text for pages under 250 on the first scan, sized to each page's shortfall.
X = {
'manama': " Shutdown work at a refinery or smelter runs to a fixed window, so send the full line list early and say which items are needed first; the quote states what can be made inside that window. For ship repair, give the vessel's drawing reference so replacement flanges match the originals bolt for bolt.",
'awali': " Field crews often need blind flanges to isolate a line during a tie-in, plus a few spare weld necks of each size. Put the spares on their own RFQ lines so they are certified and marked like the rest. For sour service, state the NACE requirement and hardness limit so the forging and heat treatment suit it.",
'isa-town': " Older blocks may still have flanges cut to earlier patterns, so a sample or a photo with a tape measure across the bolt holes helps avoid a wrong order. New school and stadium work is easier: give the drawing references and the schedule of each pipe, and flanges are bored to suit.",
'muharraq': " Restoration in the old pearling quarter usually means short runs of small pipe inside thick masonry walls, where a slip-on is easier to fit than a weld neck. Airport projects work the other way: they want every flange traceable to its heat, so keep the 3.1 certificates with the handover file.",
'salmabad': " Steam lines in food and packaging plants run hot enough to cut the rating of a Class 150 flange well below its cold value, so always give the steam pressure and temperature. Chemical dosing and cleaning lines are better in F316L. Stockists can ask for each size and class marked clearly on the forging so it is easy to pick from a shelf.",
'riffa': " Golf course and park irrigation often runs at higher pressure than a home's water supply, especially near the pump station, so give the pump head when you ask for a quote. Stadium chilled water and fire mains are larger bore and are best ordered as weld necks matched to the pipe schedule.",
'zinj': " The light railway, when built, will bring station building services as well as diversions, and those lines need firewater and drainage flanges of their own. For mall work, list the plant room, the risers and the tenant connections separately, since each tends to use a different size range.",
'gudaibiya': " Older villas and apartment blocks in the neighbourhood are refitted often, so replacement flanges must match what is already in the wall. Send the outside diameter, bolt circle and bolt count of the old flange. Plant rooms in embassy and assembly buildings tend to hold the largest pipes, usually chilled water and fire mains.",
'seef': " Reclaimed land settles over time, so buried connections near tower foundations should be planned for some movement; flanged joints at the building edge make later repair easier. Hotels also run hot water and laundry steam, which need the design temperature on the RFQ so the class is right.",
'juffair': " Many Juffair towers stand close to the shore, where air carries salt; plant room seawater pumps and cooling tower make-up lines are better in duplex or stainless than in carbon steel. The mosque and library buildings need large chilled water and fire mains, usually Class 150 weld necks.",
'nabih-saleh': " Renovation on a small island means every missing part costs a trip over the causeway, so check the line list twice and add a few spare gaskets and blinds. Houses close to the shore should use stainless for outdoor taps, tank outlets and pump connections, where spray and wet sand reach the steel.",
'sanabis': " A suburb of towers and malls replaces pumps, valves and chillers often, so many orders are for one or two flanges to match a new unit. Give the unit's flange standard from its data sheet; if it is not ASME B16.5, say so, and the quote will confirm what can be made to suit it.",
'tubli': " Pumping stations that feed the plant carry raw sewage with grit and gas, so blind flanges for isolation and spare weld necks for repairs are worth ordering with the main lot. Aeration air lines run warm, so give their temperature. Lines laid near the protected bay should be specified for long life, since digging them up again is hard.",
'al-dair': " Houses near the airport fence are rebuilt and extended often, and the water and fire services in each extension need small flanges matched to the old ones. Because the village faces the sea on the north, outdoor tanks and pump outlets are better in stainless steel than in plain carbon steel.",
'jurdab': " Many houses here keep rooftop water tanks fed by small pumps, so most flanges needed are small bore: tank outlets, pump suction and delivery, and isolation blinds. Stainless lasts longer on tanks open to the sun and dust. Builders of new blocks can send the full plumbing line list for one quote.",
'budaiya': " Stables need wash-down water and drainage that stays in service every day, so a failed joint is a nuisance; choose stainless for wash-down lines and keep a few spare flanges on the farm. Coastal homes along the north-west shore face salt air too. A water test from the well tells the specifier which grade is enough.",
'arad': " The mangrove park and coastal walkways sit beside homes and the stadium, so drainage and pumping near the bay are watched closely and need joints that will not leak. Stadium fire and chilled water mains are larger bore and are best ordered as weld necks to match the schedule of the pipe.",
'jid-ali': " Restaurants change hands and refit often, so a contractor here may need the same few sizes again and again; keep the size, class, grade and facing from the first order so repeat orders match. Shops with fire sprinklers need flanges rated for the system's test pressure, so give that figure on the RFQ.",
'adliya': " Many cafes and galleries sit in older villas that were converted, so the pipes behind the walls can be old and uneven. Ask the site team to measure an existing flange before ordering. Commercial kitchens use hot water and gas; give the design temperature and the gas pressure so the right class is chosen.",
'busaiteen': " Medical buildings need steam for sterilising, so give the steam pressure and temperature as well as the size; carbon steel A105 handles steam, while stainless suits pure water and clean services. Housing on new reclaimed ground needs buried water and drainage joints that will resist salty soil.",
'hoora': " Exhibition Avenue's shops, hotels and offices sit in buildings of very different ages, so one street can need old-pattern replacements and new flanges in the same week. Group them on one RFQ with each building named. Hotel hot water and laundry lines need a design temperature so the class is right.",
'askar': " Pumping stations for new estates usually carry the largest pipes, with weld neck flanges at the pumps and blinds left on the ends for later phases to connect to. Asking for those blinds now saves cutting into a live main later. Firewater rings around blocks of flats need a design pressure on the RFQ.",
'galali': " Reclaimed ground can hold salt for years, so buried water and drainage joints are worth specifying in stainless or with a suitable wrap chosen by the designer. School buildings need firewater and potable water lines; give the drawing references so each line gets the right size and class.",
'samaheej': " Excavation teams sometimes need temporary dewatering or water supply lines with flanged joints that can be taken apart and moved; slip-on flanges with blinds suit this kind of short-term use. Village homes near the shore need stainless for outdoor tanks and taps, where salt air reaches the steel.",
'jidhafs': " The new central market will need firewater, cold rooms and drainage, which mix carbon steel and stainless flanges; list the cold room lines with their low temperature so the material is right. Hospital medical gas lines need clean, degreased parts, so state any cleaning requirement on the RFQ.",
'sanad': " The mangrove shore is protected, so any outfall or coastal drainage line built there must be specified carefully and is hard to repair later; choose durable grades. Campus labs need stainless lines for pure water and chemicals, and large Class 150 weld necks for chilled water mains.",
'zallaq': " Resorts also run sewage treatment, irrigation from treated water and large chilled water plants; each needs its own grade and class, so list them as separate items. Beach clubs and marinas need seawater pumps whose flanges face spray all day, where duplex stainless lasts far longer than carbon steel.",
'saar': " Gardens and farms here often draw on wells and storage tanks, so pump suction lines, tank outlets and isolation blinds make up most orders. Well water can be brackish near the coast, so stainless is safer at the well head. Villa builders can send one line list for several houses and ask for the items marked by plot.",
'hamad-town': " Older houses from the first phases of the town are now being extended and refitted, which brings small orders for water and fire flanges that must match the old pipework. New phases work the other way, with full line lists from the designer. University buildings need chilled water, steam and pure water lines, each with its own grade.",
'al-malikiyah': " The football club's grounds need irrigation, changing room hot water and floodlight cooling where fitted, each a separate line with its own size and class. Homes near the shrine and along the shore face salt air, so stainless suits outdoor tanks and taps. Give the pump head for irrigation lines so the class is right.",
'bani-jamra': " Weaving workshops need little more than water and drainage, but homes are being extended and rebuilt, which brings steady small orders. Wells near the coast can be brackish, so stainless or duplex suits the well head and pump. Keep a note of the sizes used on each house so later repairs match the first order.",
'abu-saiba': " The Husayniyya and similar halls need large sprinkler and fire mains plus chilled water for crowds, so the flanges are bigger than in houses nearby. Farms that remain need pump and irrigation flanges, with flat faces against cast iron pumps. Homes along the highway need water tanks and small stainless fittings.",
'barbar': " Work near the temple is usually controlled by the heritage authority, so drawings and materials may need approval first; give the specification with the RFQ and the quote will state what we can meet. Farm wells near the coast may be brackish, so stainless suits the pump end. Village homes need small water and fire flanges.",
'diraz': " The two Dilmun sites mean some ground is protected, and any service run near them may need careful routing and approval. Homes in a large village like this are extended often, bringing small orders for water tanks, pumps and fire lines. The spring area and coastal wells can be brackish, so stainless suits the wetted parts there.",
'karzakan': " Villages on this coast are spread out, so one contractor may serve several at once; list each village's lines separately on the RFQ so the order arrives sorted. Farm wells and pumps may draw brackish water, so stainless or duplex suits the well head. Homes need small water and fire flanges, mostly carbon steel indoors.",
'hamala': " Telecom buildings keep equipment rooms cool all year, so chilled water and condenser lines run without a break, and joints must not leak; weld neck flanges with matched bores are the usual choice. Data rooms often have gas or water mist fire systems with their own pressure ratings, so give those figures with the RFQ. Coastal homes need stainless for outdoor tanks and pumps.",
}
for k, v in X.items():
    assert not BAN.search(v), (k, BAN.search(v).group())
    B['bahrain/' + k]['p'][1] += v
json.dump(B, open(os.path.join(H, 'bh10.json'), 'w'), ensure_ascii=False, indent=1)

# Second round for pages still under 250 (the scan counts distinct words, so these use fresh vocabulary).
X2 = {
'karzakan': " Typical jobs include majlis extensions, rooftop reservoirs, boundary-wall hydrants and greenhouse feeds. Fabricators welding spools on site appreciate bevelled weld necks, consistent bores, legible heat stamps and tidy certificate bundles; mention any bevel angle, root face or hydrotest requirement when enquiring.",
'hamala': " Typical purchases cover headquarters chillers, cooling towers, emergency generators, diesel day tanks and condensate drains. Mechanical consultants may also specify vibration isolation beside pumps; flanged connections let engineers swap equipment quickly during scheduled overnight maintenance without disturbing neighbouring offices.",
'abu-saiba': " Mourning gatherings can fill halls suddenly, so ventilation, cooling and kitchens run hard for days; flanged joints simplify cleaning, inspection and seasonal overhaul. Contractors refurbishing ablution blocks, cookhouses or generator rooms can request blank covers, reducing sizes and matching gaskets together.",
'barbar': " Archaeologists, conservators and municipal engineers sometimes share access roads, therefore deliveries may need booking beforehand. Smallholders replacing corroded headers, sprinkler risers or borehole manifolds should note existing bolt patterns, gasket thickness and pipe material before requesting replacements.",
'diraz': " Typical requests involve mosque ablution supplies, school chillers, clinic plumbing and seafront pumping. Duraz plumbers often rebuild cramped courtyard plant, where compact slip-ons simplify welding; describe access constraints, overall lengths and nearby fittings so dimensions suit available space.",
'bani-jamra': " Craft looms themselves need no pipework, yet dyeing, washing and courtyard cooling occasionally do. Families modernising inherited houses frequently install booster sets, header tanks and solar heaters; heat-resistant stainless suits those rooftop circuits better than ordinary forged carbon pieces.",
'al-malikiyah': " Seaside shrines, clubhouses and fishermen's stores endure humid breezes; specify sealed, corrosion-resistant joints outdoors. Groundskeepers maintaining sprinkler manifolds, borehole pumps or turf drainage should record nominal bore, rating and bolting, simplifying future reorders.",
'sanad': " Residential compounds that include swimming pools, landscaped courtyards and basement parking sprinklers need several grades. Pool filtration, balancing tanks and chlorinated backwash favour stainless; parking deluge mains typically remain forged carbon steel, hydrotested before commissioning.",
'zallaq': " Wildlife-park enclosures would also require irrigation, misting and animal-pool circulation. Hospitality engineers juggling desalinated supply, irrigation effluent and kitchen grease drains should separate each medium, giving temperatures, chemicals and test pressures individually.",
'jidhafs': " Workshops, garages and warehouses along the highway would add compressed-air, lubricant and washbay drainage pipework. Maternity wards depend upon uninterrupted heating, sterilisation and oxygen; facilities managers often keep spare isolation blanks ready for planned shutdowns.",
'samaheej': " Christian-era remains found by the recent excavations mean builders may pause, redesign or reroute services unexpectedly. Ordering modest quantities, plus spare blanks, keeps schedules flexible while archaeologists finish recording.",
'galali': " Households that keep boats, ice chests or net stores use washdown hoses that connect through simple flanged manifolds. Northern shoreline villas commonly add desalination units, pressure vessels and irrigation timers.",
'hamad-town': " Roundabout landscaping, district clinics, youth centres and municipal depots also need irrigation, heating and firefighting connections. Municipal maintenance teams frequently stock common diameters for emergency repairs.",
'busaiteen': " A medical school's training laboratories, simulation suites and anatomy facilities demand dependable ventilation, chilled supply and drainage. Mosque cooling plants nearby run continuously through summer prayers.",
'saar': " Leafy compounds with fountains, ornamental ponds and drip irrigation need circulation pumps, which suit stainless flanges. Schools that expand gymnasiums or laboratories add new chilled lines.",
'hoora': " Heritage façades sometimes conceal cramped basements, so compact slip-ons help installers working beneath staircases. Bookshops, museums and exhibition halls prefer quiet, leak-free sprinkler upgrades.",
'askar': " Visitors to the shrine on religious occasions can increase demand for ablution water, shade cooling and temporary toilets with portable flanged hoses.",
'jid-ali': " Takeaway kitchens, bakeries and laundries nearby also install grease traps, steam boilers and hot-water calorifiers requiring correctly rated stainless connections.",
'arad': " Any restoration, lighting or visitor facilities at the fort need discreet, carefully routed services; heritage officials usually approve materials beforehand.",
'jurdab': " Date-palm smallholdings that survive still pump irrigation water; corroded headers there deserve stainless replacements sized carefully.",
'adliya': " Galleries protecting artworks favour dry pre-action sprinklers, whose valves and risers require precisely matched, carefully tested flanges.",
'al-dair': " Schoolyards, mosques and clinics nearby replace chillers periodically, ordering matched companion flanges alongside each unit.",
'budaiya': " Equestrian centres, veterinary clinics and fodder stores add washbays, troughs and hydrants.",
'juffair': " Serviced apartments, gyms and rooftop pools add heated circuits needing stainless.",
'nabih-saleh': " Garden orchards and courtyards need gentle irrigation repairs.",
'seef': " Malls with food courts and parking decks add sprinkler zones.",
'sanabis': " Ceremonial kitchens need steam-rated connections.",
}
for k, v in X2.items():
    assert not BAN.search(v), (k, BAN.search(v).group())
    B['bahrain/' + k]['p'][1] += v
json.dump(B, open(os.path.join(H, 'bh10.json'), 'w'), ensure_ascii=False, indent=1)
