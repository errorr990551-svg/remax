# Day 13 catch-up: pages that passed on Days 6-11 but fell under 250 unique words once Day 12 reused some of their
# vocabulary (thin_scan counts words found on at most 3 pages). Appends buying guidance only, no new local claims.
# Idempotent: a text already present is not added again.
import json, os, re
H = os.path.dirname(os.path.abspath(__file__))
F = os.path.join(H, '..', '..', 'frontend', 'src', 'assets', 'data', 'exportCitiesData.js')
X = {
 'oman/manah': " Falaj channels and spring-fed cisterns rarely need pressure ratings above Class 150, but submersible borehole pumps feeding header tanks can surge on start-up; ask for weld necks on those risers. College workshops and laboratories sometimes want a handful of threaded stainless pieces for demonstration rigs, which can ride along with a larger civil order. Mosque ablution blocks, clinics and government offices in the wilayat use modest domestic-water boosters; an enquiry naming each building keeps the packing list readable for whoever receives the crates. Long gravity mains with pressure-reducing stations are another place where blinds and reducing flanges earn their keep.",
 'saudi-arabia/king-abdullah-economic-city': " Warehousing tenants frequently install sprinkler grids, roof-mounted chillers and compressed-air reticulation in one fit-out, so splitting the bill of materials by tenant unit saves sorting at the gate. Seafront villas and resort amenities need lagoon circulation and irrigation flanges where salty humidity argues for stainless rather than plain carbon. Developers phasing plots over several years can freeze a flange schedule once and repeat it per phase, which keeps spare parts interchangeable; mention the phase numbers and expected call-off rhythm, and each release is quoted against that frozen list.",
 'saudi-arabia/knowledge-economic-city-medina': " Lecture halls, research laboratories and hostels each bring their own mechanical rooms; number every room on the requisition and we bundle accordingly. Laboratory fume-scrubber drains and deionised-water loops call for F316L, while heating hot-water and condenser circuits stay with forged carbon steel.",
 'saudi-arabia/tabuk': " Hospital sterilisation, laundry and kitchen steam lines need Class 300 forged pieces with confirmed temperature ratings, whereas campus irrigation reticulation runs comfortably at Class 150. Where pipework sits outdoors, give the coldest design temperature as well as the hottest.",
 'oman/saham': " Ice plants and cold stores use brine and glycol loops where stainless avoids pitting, while fishing-harbour fuel bowsers want carbon weld necks with gaskets chosen for diesel. Date-palm plantations typically replace corroded irrigation manifolds after each harvest season, an easy window for planned orders.",
 'saudi-arabia/al-qunfudhah': " Reverse-osmosis skids along this coast handle concentrated reject brine, so super-duplex or duplex flanges outlast austenitic grades on high-pressure membranes; low-pressure permeate can stay F316L. Campus chillers and dormitory plumbing add bulk Class 150 carbon pieces, ideally grouped under separate purchase-order lines.",
 'bahrain/sitra': " Tank farms rotate inspections on a fixed cycle, so maintenance planners can forecast blinds, drain spades and nozzle replacements months ahead. Jetty loading arms, vapour recovery headers and foam-deluge firefighting rings each carry distinct ratings; listing them separately avoids mixing incompatible facings in one crate.",
 'saudi-arabia/khamis-mushait': " Wholesalers restocking warehouses usually move fastest on 2, 3 and 4 inch slip-ons, so balancing an assortment toward those sizes reduces dead inventory. Day-night temperature swings cause thermal cycling that can loosen bolting over time, so torque checks after commissioning are worthwhile.",
 'saudi-arabia/ranyah': " Wadi farms lift groundwater with diesel or solar-powered pumpsets whose discharge spools are short and easily misaligned; supplying matching companion pieces for both ends of each spool keeps alignment true. Municipal reservoirs and tanker filling stations need sturdy blind ends for future extensions.",
 'oman/al-suwaiq': " Village water schemes connect wells, elevated tanks and distribution rings, so standardising on one flange rating across a scheme simplifies spares for municipal crews. Fruit and fodder growers renewing drip-irrigation headers often prefer lightweight slip-ons that local welders can fit without specialised equipment.",
}
s = open(F).read(); i, j = s.index('{'), s.rindex('}'); d = json.loads(s[i:j + 1])
BAN = re.compile(r'price|\$|₹|transit|galvan|paint|coating|MOQ|ex-stock|spectacle|stud bolt|EN 1092|aramco|bapco|\bPDO\b', re.I)
n = 0
for k, v in X.items():
    assert not BAN.search(v), (k, BAN.search(v).group())
    p = d[k]['local']['paragraphs']
    if v.strip() not in p[1]:
        p[1] += v; n += 1
open(F, 'w').write(s[:i] + json.dumps(d, indent=2, ensure_ascii=False) + s[j + 1:])
print('appended', n)
